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

export function getV1Key() {
  return ['v1'] as const
}

export function getPatchV1AgeRatingDeclarationsIdMutationKey() {
  return ['v1', '/v1/ageRatingDeclarations/{id}', 'PATCH'] as const
}

export function getPatchV1AgeRatingDeclarationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.ageRatingDeclarations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AgeRatingDeclarationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ageRatingDeclarations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AgeRatingDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.ageRatingDeclarations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.ageRatingDeclarations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AgeRatingDeclarationsIdMutationOptions<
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

export function getV1AppCategoriesQueryKey(
  options?: Parameters<typeof client.v1.appCategories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories', keyArgs] as const
}

export function getV1AppCategoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appCategories.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.appCategories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppCategoriesQueryKey>
  >({
    queryKey: getV1AppCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.appCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppCategories<
  TData = Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppCategories<
  TData = Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appCategories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appCategories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppCategoriesIdQueryKey(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories/{id}', params, keyArgs] as const
}

export function getV1AppCategoriesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppCategoriesIdQueryKey>
  >({
    queryKey: getV1AppCategoriesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appCategories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppCategoriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppCategoriesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppCategoriesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppCategoriesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppCategoriesIdParentQueryKey(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories/{id}/parent', params, keyArgs] as const
}

export function getV1AppCategoriesIdParentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppCategoriesIdParentQueryKey>
  >({
    queryKey: getV1AppCategoriesIdParentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appCategories(params)
        .parent.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppCategoriesIdParent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppCategoriesIdParentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppCategoriesIdParentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppCategoriesIdParent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['parent']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppCategoriesIdParentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['parent']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppCategoriesIdParentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppCategoriesIdSubcategoriesQueryKey(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appCategories/{id}/subcategories', params, keyArgs] as const
}

export function getV1AppCategoriesIdSubcategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppCategoriesIdSubcategoriesQueryKey>
  >({
    queryKey: getV1AppCategoriesIdSubcategoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appCategories(params)
        .subcategories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppCategoriesIdSubcategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppCategoriesIdSubcategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppCategoriesIdSubcategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppCategoriesIdSubcategories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appCategories>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppCategoriesIdSubcategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appCategories>['subcategories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppCategoriesIdSubcategoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppEncryptionDeclarationsQueryKey(
  options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appEncryptionDeclarations', keyArgs] as const
}

export function getV1AppEncryptionDeclarationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppEncryptionDeclarationsQueryKey>
  >({
    queryKey: getV1AppEncryptionDeclarationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.appEncryptionDeclarations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppEncryptionDeclarations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppEncryptionDeclarationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppEncryptionDeclarationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppEncryptionDeclarations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appEncryptionDeclarations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppEncryptionDeclarationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appEncryptionDeclarations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppEncryptionDeclarationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppEncryptionDeclarationsIdQueryKey(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appEncryptionDeclarations/{id}', params, keyArgs] as const
}

export function getV1AppEncryptionDeclarationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppEncryptionDeclarationsIdQueryKey>
  >({
    queryKey: getV1AppEncryptionDeclarationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appEncryptionDeclarations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppEncryptionDeclarationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppEncryptionDeclarationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppEncryptionDeclarationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppEncryptionDeclarationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppEncryptionDeclarationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppEncryptionDeclarationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppEncryptionDeclarationsIdAppQueryKey(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appEncryptionDeclarations/{id}/app', params, keyArgs] as const
}

export function getV1AppEncryptionDeclarationsIdAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppEncryptionDeclarationsIdAppQueryKey>
  >({
    queryKey: getV1AppEncryptionDeclarationsIdAppQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appEncryptionDeclarations(params)
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppEncryptionDeclarationsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppEncryptionDeclarationsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppEncryptionDeclarationsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppEncryptionDeclarationsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppEncryptionDeclarationsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appEncryptionDeclarations>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppEncryptionDeclarationsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/appEncryptionDeclarations/{id}/relationships/builds', 'POST'] as const
}

export function getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appEncryptionDeclarations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appEncryptionDeclarations(params)
        .relationships.builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppEncryptionDeclarationsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appEncryptionDeclarations>['relationships']['builds']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appEncryptionDeclarations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.appEncryptionDeclarations
              >['relationships']['builds']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v1.appEncryptionDeclarations
            >['relationships']['builds']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v1.appEncryptionDeclarations
            >['relationships']['builds']['post']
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
  const mutationDefaults = getPostV1AppEncryptionDeclarationsIdRelationshipsBuildsMutationOptions<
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

export function getPostV1AppInfoLocalizationsMutationKey() {
  return ['v1', '/v1/appInfoLocalizations', 'POST'] as const
}

export function getPostV1AppInfoLocalizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appInfoLocalizations.post>[0]
      options?: Parameters<typeof client.v1.appInfoLocalizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppInfoLocalizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appInfoLocalizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppInfoLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appInfoLocalizations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appInfoLocalizations.post>[0]
          options?: Parameters<typeof client.v1.appInfoLocalizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppInfoLocalizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppInfoLocalizationsIdQueryKey(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfoLocalizations/{id}', params, keyArgs] as const
}

export function getV1AppInfoLocalizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfoLocalizationsIdQueryKey>
  >({
    queryKey: getV1AppInfoLocalizationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfoLocalizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfoLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfoLocalizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppInfoLocalizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppInfoLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfoLocalizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppInfoLocalizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1AppInfoLocalizationsIdMutationKey() {
  return ['v1', '/v1/appInfoLocalizations/{id}', 'DELETE'] as const
}

export function getDeleteV1AppInfoLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appInfoLocalizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppInfoLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appInfoLocalizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppInfoLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AppInfoLocalizationsIdMutationOptions<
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

export function getPatchV1AppInfoLocalizationsIdMutationKey() {
  return ['v1', '/v1/appInfoLocalizations/{id}', 'PATCH'] as const
}

export function getPatchV1AppInfoLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appInfoLocalizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppInfoLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appInfoLocalizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppInfoLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appInfoLocalizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appInfoLocalizations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AppInfoLocalizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppInfosIdQueryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}', params, keyArgs] as const
}

export function getV1AppInfosIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfosIdQueryKey>
  >({
    queryKey: getV1AppInfosIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppInfosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppInfosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppInfosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1AppInfosIdMutationKey() {
  return ['v1', '/v1/appInfos/{id}', 'PATCH'] as const
}

export function getPatchV1AppInfosIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appInfos>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppInfosIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appInfos(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppInfosId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appInfos>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AppInfosIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppInfosIdAgeRatingDeclarationQueryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/ageRatingDeclaration', params, keyArgs] as const
}

export function getV1AppInfosIdAgeRatingDeclarationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfosIdAgeRatingDeclarationQueryKey>
  >({
    queryKey: getV1AppInfosIdAgeRatingDeclarationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfos(params)
        .ageRatingDeclaration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfosIdAgeRatingDeclaration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdAgeRatingDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppInfosIdAgeRatingDeclarationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppInfosIdAgeRatingDeclaration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdAgeRatingDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['ageRatingDeclaration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppInfosIdAgeRatingDeclarationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppInfosIdAppInfoLocalizationsQueryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/appInfoLocalizations', params, keyArgs] as const
}

export function getV1AppInfosIdAppInfoLocalizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfosIdAppInfoLocalizationsQueryKey>
  >({
    queryKey: getV1AppInfosIdAppInfoLocalizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfos(params)
        .appInfoLocalizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfosIdAppInfoLocalizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdAppInfoLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppInfosIdAppInfoLocalizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppInfosIdAppInfoLocalizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdAppInfoLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['appInfoLocalizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppInfosIdAppInfoLocalizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppInfosIdPrimaryCategoryQueryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/primaryCategory', params, keyArgs] as const
}

export function getV1AppInfosIdPrimaryCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfosIdPrimaryCategoryQueryKey>
  >({
    queryKey: getV1AppInfosIdPrimaryCategoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfos(params)
        .primaryCategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfosIdPrimaryCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdPrimaryCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppInfosIdPrimaryCategoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppInfosIdPrimaryCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdPrimaryCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primaryCategory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppInfosIdPrimaryCategoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppInfosIdPrimarySubcategoryOneQueryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/primarySubcategoryOne', params, keyArgs] as const
}

export function getV1AppInfosIdPrimarySubcategoryOneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfosIdPrimarySubcategoryOneQueryKey>
  >({
    queryKey: getV1AppInfosIdPrimarySubcategoryOneQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfos(params)
        .primarySubcategoryOne.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfosIdPrimarySubcategoryOne<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdPrimarySubcategoryOneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppInfosIdPrimarySubcategoryOneQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppInfosIdPrimarySubcategoryOne<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdPrimarySubcategoryOneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppInfosIdPrimarySubcategoryOneQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppInfosIdPrimarySubcategoryTwoQueryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/primarySubcategoryTwo', params, keyArgs] as const
}

export function getV1AppInfosIdPrimarySubcategoryTwoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfosIdPrimarySubcategoryTwoQueryKey>
  >({
    queryKey: getV1AppInfosIdPrimarySubcategoryTwoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfos(params)
        .primarySubcategoryTwo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfosIdPrimarySubcategoryTwo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdPrimarySubcategoryTwoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppInfosIdPrimarySubcategoryTwoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppInfosIdPrimarySubcategoryTwo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdPrimarySubcategoryTwoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['primarySubcategoryTwo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppInfosIdPrimarySubcategoryTwoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppInfosIdSecondaryCategoryQueryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/secondaryCategory', params, keyArgs] as const
}

export function getV1AppInfosIdSecondaryCategoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfosIdSecondaryCategoryQueryKey>
  >({
    queryKey: getV1AppInfosIdSecondaryCategoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfos(params)
        .secondaryCategory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfosIdSecondaryCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdSecondaryCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppInfosIdSecondaryCategoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppInfosIdSecondaryCategory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdSecondaryCategoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondaryCategory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppInfosIdSecondaryCategoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppInfosIdSecondarySubcategoryOneQueryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/secondarySubcategoryOne', params, keyArgs] as const
}

export function getV1AppInfosIdSecondarySubcategoryOneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfosIdSecondarySubcategoryOneQueryKey>
  >({
    queryKey: getV1AppInfosIdSecondarySubcategoryOneQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfos(params)
        .secondarySubcategoryOne.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfosIdSecondarySubcategoryOne<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdSecondarySubcategoryOneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppInfosIdSecondarySubcategoryOneQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppInfosIdSecondarySubcategoryOne<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdSecondarySubcategoryOneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryOne']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppInfosIdSecondarySubcategoryOneQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppInfosIdSecondarySubcategoryTwoQueryKey(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appInfos/{id}/secondarySubcategoryTwo', params, keyArgs] as const
}

export function getV1AppInfosIdSecondarySubcategoryTwoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppInfosIdSecondarySubcategoryTwoQueryKey>
  >({
    queryKey: getV1AppInfosIdSecondarySubcategoryTwoQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appInfos(params)
        .secondarySubcategoryTwo.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppInfosIdSecondarySubcategoryTwo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdSecondarySubcategoryTwoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppInfosIdSecondarySubcategoryTwoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppInfosIdSecondarySubcategoryTwo<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appInfos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppInfosIdSecondarySubcategoryTwoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appInfos>['secondarySubcategoryTwo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppInfosIdSecondarySubcategoryTwoQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AppPreOrdersMutationKey() {
  return ['v1', '/v1/appPreOrders', 'POST'] as const
}

export function getPostV1AppPreOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appPreOrders.post>[0]
      options?: Parameters<typeof client.v1.appPreOrders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppPreOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreOrders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppPreOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appPreOrders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appPreOrders.post>[0]
          options?: Parameters<typeof client.v1.appPreOrders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppPreOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppPreOrdersIdQueryKey(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreOrders/{id}', params, keyArgs] as const
}

export function getV1AppPreOrdersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPreOrdersIdQueryKey>
  >({
    queryKey: getV1AppPreOrdersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPreOrders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPreOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppPreOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppPreOrdersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreOrdersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppPreOrdersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1AppPreOrdersIdMutationKey() {
  return ['v1', '/v1/appPreOrders/{id}', 'DELETE'] as const
}

export function getDeleteV1AppPreOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appPreOrders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppPreOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreOrders(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppPreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AppPreOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1AppPreOrdersIdMutationKey() {
  return ['v1', '/v1/appPreOrders/{id}', 'PATCH'] as const
}

export function getPatchV1AppPreOrdersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appPreOrders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppPreOrdersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreOrders(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppPreOrdersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appPreOrders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreOrders>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appPreOrders>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AppPreOrdersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AppPreviewSetsMutationKey() {
  return ['v1', '/v1/appPreviewSets', 'POST'] as const
}

export function getPostV1AppPreviewSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appPreviewSets.post>[0]
      options?: Parameters<typeof client.v1.appPreviewSets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppPreviewSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviewSets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppPreviewSets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appPreviewSets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appPreviewSets.post>[0]
          options?: Parameters<typeof client.v1.appPreviewSets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppPreviewSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppPreviewSetsIdQueryKey(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviewSets/{id}', params, keyArgs] as const
}

export function getV1AppPreviewSetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPreviewSetsIdQueryKey>
  >({
    queryKey: getV1AppPreviewSetsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPreviewSets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPreviewSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreviewSetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppPreviewSetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppPreviewSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreviewSetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppPreviewSetsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1AppPreviewSetsIdMutationKey() {
  return ['v1', '/v1/appPreviewSets/{id}', 'DELETE'] as const
}

export function getDeleteV1AppPreviewSetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appPreviewSets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppPreviewSetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviewSets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppPreviewSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AppPreviewSetsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppPreviewSetsIdAppPreviewsQueryKey(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviewSets/{id}/appPreviews', params, keyArgs] as const
}

export function getV1AppPreviewSetsIdAppPreviewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPreviewSetsIdAppPreviewsQueryKey>
  >({
    queryKey: getV1AppPreviewSetsIdAppPreviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPreviewSets(params)
        .appPreviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPreviewSetsIdAppPreviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreviewSetsIdAppPreviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppPreviewSetsIdAppPreviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppPreviewSetsIdAppPreviews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreviewSetsIdAppPreviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreviewSets>['appPreviews']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppPreviewSetsIdAppPreviewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryKey(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviewSets/{id}/relationships/appPreviews', params, keyArgs] as const
}

export function getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryKey>
  >({
    queryKey: getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPreviewSets(params)
        .relationships.appPreviews.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPreviewSetsIdRelationshipsAppPreviews<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppPreviewSetsIdRelationshipsAppPreviews<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppPreviewSetsIdRelationshipsAppPreviewsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsMutationKey() {
  return ['v1', '/v1/appPreviewSets/{id}/relationships/appPreviews', 'PATCH'] as const
}

export function getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appPreviewSets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appPreviewSets(params)
        .relationships.appPreviews.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppPreviewSetsIdRelationshipsAppPreviews<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appPreviewSets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.appPreviewSets>['relationships']['appPreviews']['patch']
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
  const mutationDefaults = getPatchV1AppPreviewSetsIdRelationshipsAppPreviewsMutationOptions<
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

export function getPostV1AppPreviewsMutationKey() {
  return ['v1', '/v1/appPreviews', 'POST'] as const
}

export function getPostV1AppPreviewsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appPreviews.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appPreviews.post>[0]
      options?: Parameters<typeof client.v1.appPreviews.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppPreviewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviews.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppPreviews<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPreviews.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appPreviews.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appPreviews.post>[0]
          options?: Parameters<typeof client.v1.appPreviews.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppPreviewsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppPreviewsIdQueryKey(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPreviews/{id}', params, keyArgs] as const
}

export function getV1AppPreviewsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPreviewsIdQueryKey>
  >({
    queryKey: getV1AppPreviewsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPreviews(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPreviewsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreviewsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppPreviewsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppPreviewsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPreviewsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPreviews>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppPreviewsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1AppPreviewsIdMutationKey() {
  return ['v1', '/v1/appPreviews/{id}', 'DELETE'] as const
}

export function getDeleteV1AppPreviewsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appPreviews>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppPreviewsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviews(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppPreviewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appPreviews>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AppPreviewsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1AppPreviewsIdMutationKey() {
  return ['v1', '/v1/appPreviews/{id}', 'PATCH'] as const
}

export function getPatchV1AppPreviewsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appPreviews>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppPreviewsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appPreviews(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppPreviewsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appPreviews>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPreviews>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appPreviews>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AppPreviewsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppPricePointsQueryKey(
  options?: Parameters<typeof client.v1.appPricePoints.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPricePoints', keyArgs] as const
}

export function getV1AppPricePointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.appPricePoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.appPricePoints.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPricePointsQueryKey>
  >({
    queryKey: getV1AppPricePointsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.appPricePoints.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPricePoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.appPricePoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPricePointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appPricePoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppPricePointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppPricePoints<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.appPricePoints.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appPricePoints.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPricePointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appPricePoints.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppPricePointsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppPricePointsIdQueryKey(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPricePoints/{id}', params, keyArgs] as const
}

export function getV1AppPricePointsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPricePointsIdQueryKey>
  >({
    queryKey: getV1AppPricePointsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPricePoints(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPricePointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPricePointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppPricePointsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppPricePointsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPricePointsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppPricePointsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppPricePointsIdTerritoryQueryKey(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPricePoints/{id}/territory', params, keyArgs] as const
}

export function getV1AppPricePointsIdTerritoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPricePointsIdTerritoryQueryKey>
  >({
    queryKey: getV1AppPricePointsIdTerritoryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPricePoints(params)
        .territory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPricePointsIdTerritory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPricePointsIdTerritoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppPricePointsIdTerritoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppPricePointsIdTerritory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPricePoints>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPricePointsIdTerritoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPricePoints>['territory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppPricePointsIdTerritoryQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppPriceTiersQueryKey(
  options?: Parameters<typeof client.v1.appPriceTiers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPriceTiers', keyArgs] as const
}

export function getV1AppPriceTiersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.appPriceTiers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPriceTiersQueryKey>
  >({
    queryKey: getV1AppPriceTiersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.appPriceTiers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPriceTiers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPriceTiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appPriceTiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppPriceTiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppPriceTiers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appPriceTiers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPriceTiersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.appPriceTiers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppPriceTiersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppPriceTiersIdQueryKey(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPriceTiers/{id}', params, keyArgs] as const
}

export function getV1AppPriceTiersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPriceTiersIdQueryKey>
  >({
    queryKey: getV1AppPriceTiersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPriceTiers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPriceTiersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPriceTiersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppPriceTiersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppPriceTiersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPriceTiersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppPriceTiersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppPriceTiersIdPricePointsQueryKey(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPriceTiers/{id}/pricePoints', params, keyArgs] as const
}

export function getV1AppPriceTiersIdPricePointsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPriceTiersIdPricePointsQueryKey>
  >({
    queryKey: getV1AppPriceTiersIdPricePointsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPriceTiers(params)
        .pricePoints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPriceTiersIdPricePoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPriceTiersIdPricePointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppPriceTiersIdPricePointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppPriceTiersIdPricePoints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPriceTiers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPriceTiersIdPricePointsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPriceTiers>['pricePoints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppPriceTiersIdPricePointsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppPricesIdQueryKey(
  params: Parameters<typeof client.v1.appPrices>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appPrices/{id}', params, keyArgs] as const
}

export function getV1AppPricesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPrices>[0],
  options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppPricesIdQueryKey>
  >({
    queryKey: getV1AppPricesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appPrices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppPricesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPrices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPricesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppPricesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppPricesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appPrices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appPrices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppPricesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appPrices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppPricesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1AppScreenshotSetsMutationKey() {
  return ['v1', '/v1/appScreenshotSets', 'POST'] as const
}

export function getPostV1AppScreenshotSetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appScreenshotSets.post>[0]
      options?: Parameters<typeof client.v1.appScreenshotSets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppScreenshotSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appScreenshotSets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppScreenshotSets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appScreenshotSets.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appScreenshotSets.post>[0]
          options?: Parameters<typeof client.v1.appScreenshotSets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppScreenshotSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppScreenshotSetsIdQueryKey(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshotSets/{id}', params, keyArgs] as const
}

export function getV1AppScreenshotSetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppScreenshotSetsIdQueryKey>
  >({
    queryKey: getV1AppScreenshotSetsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appScreenshotSets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppScreenshotSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppScreenshotSetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppScreenshotSetsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppScreenshotSetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppScreenshotSetsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppScreenshotSetsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1AppScreenshotSetsIdMutationKey() {
  return ['v1', '/v1/appScreenshotSets/{id}', 'DELETE'] as const
}

export function getDeleteV1AppScreenshotSetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appScreenshotSets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppScreenshotSetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appScreenshotSets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppScreenshotSetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AppScreenshotSetsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppScreenshotSetsIdAppScreenshotsQueryKey(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshotSets/{id}/appScreenshots', params, keyArgs] as const
}

export function getV1AppScreenshotSetsIdAppScreenshotsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppScreenshotSetsIdAppScreenshotsQueryKey>
  >({
    queryKey: getV1AppScreenshotSetsIdAppScreenshotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appScreenshotSets(params)
        .appScreenshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppScreenshotSetsIdAppScreenshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppScreenshotSetsIdAppScreenshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppScreenshotSetsIdAppScreenshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppScreenshotSetsIdAppScreenshots<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppScreenshotSetsIdAppScreenshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appScreenshotSets>['appScreenshots']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppScreenshotSetsIdAppScreenshotsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryKey(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshotSets/{id}/relationships/appScreenshots', params, keyArgs] as const
}

export function getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryKey>
  >({
    queryKey: getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appScreenshotSets(params)
        .relationships.appScreenshots.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppScreenshotSetsIdRelationshipsAppScreenshots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.appScreenshotSets
              >['relationships']['appScreenshots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppScreenshotSetsIdRelationshipsAppScreenshots<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.appScreenshotSets
              >['relationships']['appScreenshots']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppScreenshotSetsIdRelationshipsAppScreenshotsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsMutationKey() {
  return ['v1', '/v1/appScreenshotSets/{id}/relationships/appScreenshots', 'PATCH'] as const
}

export function getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appScreenshotSets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appScreenshotSets(params)
        .relationships.appScreenshots.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppScreenshotSetsIdRelationshipsAppScreenshots<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appScreenshotSets>['relationships']['appScreenshots']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appScreenshotSets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.appScreenshotSets
              >['relationships']['appScreenshots']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v1.appScreenshotSets
            >['relationships']['appScreenshots']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v1.appScreenshotSets
            >['relationships']['appScreenshots']['patch']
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
  const mutationDefaults = getPatchV1AppScreenshotSetsIdRelationshipsAppScreenshotsMutationOptions<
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

export function getPostV1AppScreenshotsMutationKey() {
  return ['v1', '/v1/appScreenshots', 'POST'] as const
}

export function getPostV1AppScreenshotsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appScreenshots.post>[0]
      options?: Parameters<typeof client.v1.appScreenshots.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppScreenshotsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appScreenshots.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppScreenshots<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.appScreenshots.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appScreenshots.post>[0]
          options?: Parameters<typeof client.v1.appScreenshots.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppScreenshotsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppScreenshotsIdQueryKey(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appScreenshots/{id}', params, keyArgs] as const
}

export function getV1AppScreenshotsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppScreenshotsIdQueryKey>
  >({
    queryKey: getV1AppScreenshotsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appScreenshots(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppScreenshotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppScreenshotsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppScreenshotsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppScreenshotsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppScreenshotsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppScreenshotsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1AppScreenshotsIdMutationKey() {
  return ['v1', '/v1/appScreenshots/{id}', 'DELETE'] as const
}

export function getDeleteV1AppScreenshotsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appScreenshots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppScreenshotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appScreenshots(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppScreenshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AppScreenshotsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1AppScreenshotsIdMutationKey() {
  return ['v1', '/v1/appScreenshots/{id}', 'PATCH'] as const
}

export function getPatchV1AppScreenshotsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appScreenshots>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppScreenshotsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appScreenshots(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppScreenshotsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appScreenshots>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appScreenshots>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appScreenshots>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AppScreenshotsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1AppStoreReviewAttachmentsMutationKey() {
  return ['v1', '/v1/appStoreReviewAttachments', 'POST'] as const
}

export function getPostV1AppStoreReviewAttachmentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreReviewAttachments.post>[0]
      options?: Parameters<typeof client.v1.appStoreReviewAttachments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreReviewAttachmentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreReviewAttachments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreReviewAttachments<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appStoreReviewAttachments.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appStoreReviewAttachments.post>[0]
          options?: Parameters<typeof client.v1.appStoreReviewAttachments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppStoreReviewAttachmentsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppStoreReviewAttachmentsIdQueryKey(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreReviewAttachments/{id}', params, keyArgs] as const
}

export function getV1AppStoreReviewAttachmentsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreReviewAttachmentsIdQueryKey>
  >({
    queryKey: getV1AppStoreReviewAttachmentsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreReviewAttachments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreReviewAttachmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreReviewAttachmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreReviewAttachmentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreReviewAttachmentsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreReviewAttachmentsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreReviewAttachmentsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1AppStoreReviewAttachmentsIdMutationKey() {
  return ['v1', '/v1/appStoreReviewAttachments/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreReviewAttachmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreReviewAttachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreReviewAttachmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreReviewAttachments(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreReviewAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AppStoreReviewAttachmentsIdMutationOptions<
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

export function getPatchV1AppStoreReviewAttachmentsIdMutationKey() {
  return ['v1', '/v1/appStoreReviewAttachments/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreReviewAttachmentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreReviewAttachments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreReviewAttachmentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreReviewAttachments(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreReviewAttachmentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreReviewAttachments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appStoreReviewAttachments>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AppStoreReviewAttachmentsIdMutationOptions<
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

export function getPostV1AppStoreReviewDetailsMutationKey() {
  return ['v1', '/v1/appStoreReviewDetails', 'POST'] as const
}

export function getPostV1AppStoreReviewDetailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreReviewDetails.post>[0]
      options?: Parameters<typeof client.v1.appStoreReviewDetails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreReviewDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreReviewDetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreReviewDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appStoreReviewDetails.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appStoreReviewDetails.post>[0]
          options?: Parameters<typeof client.v1.appStoreReviewDetails.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppStoreReviewDetailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppStoreReviewDetailsIdQueryKey(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreReviewDetails/{id}', params, keyArgs] as const
}

export function getV1AppStoreReviewDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreReviewDetailsIdQueryKey>
  >({
    queryKey: getV1AppStoreReviewDetailsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreReviewDetails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreReviewDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreReviewDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreReviewDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreReviewDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreReviewDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreReviewDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1AppStoreReviewDetailsIdMutationKey() {
  return ['v1', '/v1/appStoreReviewDetails/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreReviewDetailsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreReviewDetails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreReviewDetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreReviewDetails(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appStoreReviewDetails>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AppStoreReviewDetailsIdMutationOptions<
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

export function getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryKey(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/appStoreReviewDetails/{id}/appStoreReviewAttachments',
    params,
    keyArgs,
  ] as const
}

export function getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryKey>
  >({
    queryKey: getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreReviewDetails(params)
        .appStoreReviewAttachments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreReviewDetailsIdAppStoreReviewAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreReviewDetailsIdAppStoreReviewAttachments<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreReviewDetails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreReviewDetails>['appStoreReviewAttachments']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreReviewDetailsIdAppStoreReviewAttachmentsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AppStoreVersionLocalizationsMutationKey() {
  return ['v1', '/v1/appStoreVersionLocalizations', 'POST'] as const
}

export function getPostV1AppStoreVersionLocalizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreVersionLocalizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersionLocalizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreVersionLocalizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appStoreVersionLocalizations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[0]
          options?: Parameters<typeof client.v1.appStoreVersionLocalizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppStoreVersionLocalizationsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionLocalizationsIdQueryKey(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersionLocalizations/{id}', params, keyArgs] as const
}

export function getV1AppStoreVersionLocalizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionLocalizationsIdQueryKey>
  >({
    queryKey: getV1AppStoreVersionLocalizationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionLocalizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionLocalizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionLocalizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionLocalizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1AppStoreVersionLocalizationsIdMutationKey() {
  return ['v1', '/v1/appStoreVersionLocalizations/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreVersionLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreVersionLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreVersionLocalizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['delete']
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
  const mutationDefaults = getDeleteV1AppStoreVersionLocalizationsIdMutationOptions<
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

export function getPatchV1AppStoreVersionLocalizationsIdMutationKey() {
  return ['v1', '/v1/appStoreVersionLocalizations/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreVersionLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreVersionLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreVersionLocalizationsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.appStoreVersionLocalizations>['patch']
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
  const mutationDefaults = getPatchV1AppStoreVersionLocalizationsIdMutationOptions<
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

export function getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryKey(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersionLocalizations/{id}/appPreviewSets', params, keyArgs] as const
}

export function getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryKey>
  >({
    queryKey: getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(params)
        .appPreviewSets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionLocalizationsIdAppPreviewSets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionLocalizationsIdAppPreviewSets<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appPreviewSets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionLocalizationsIdAppPreviewSetsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryKey(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersionLocalizations/{id}/appScreenshotSets', params, keyArgs] as const
}

export function getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryKey>
  >({
    queryKey: getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersionLocalizations(params)
        .appScreenshotSets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionLocalizationsIdAppScreenshotSets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionLocalizationsIdAppScreenshotSets<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersionLocalizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersionLocalizations>['appScreenshotSets']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionLocalizationsIdAppScreenshotSetsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1AppStoreVersionPhasedReleasesMutationKey() {
  return ['v1', '/v1/appStoreVersionPhasedReleases', 'POST'] as const
}

export function getPostV1AppStoreVersionPhasedReleasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreVersionPhasedReleasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersionPhasedReleases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreVersionPhasedReleases<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appStoreVersionPhasedReleases.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[0]
          options?: Parameters<typeof client.v1.appStoreVersionPhasedReleases.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppStoreVersionPhasedReleasesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AppStoreVersionPhasedReleasesIdMutationKey() {
  return ['v1', '/v1/appStoreVersionPhasedReleases/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreVersionPhasedReleasesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreVersionPhasedReleasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionPhasedReleases(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreVersionPhasedReleasesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['delete']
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
  const mutationDefaults = getDeleteV1AppStoreVersionPhasedReleasesIdMutationOptions<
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

export function getPatchV1AppStoreVersionPhasedReleasesIdMutationKey() {
  return ['v1', '/v1/appStoreVersionPhasedReleases/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreVersionPhasedReleasesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreVersionPhasedReleasesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionPhasedReleases(params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreVersionPhasedReleasesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreVersionPhasedReleases>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']>[0]
          options?: Parameters<
            ReturnType<typeof client.v1.appStoreVersionPhasedReleases>['patch']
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
  const mutationDefaults = getPatchV1AppStoreVersionPhasedReleasesIdMutationOptions<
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

export function getPostV1AppStoreVersionSubmissionsMutationKey() {
  return ['v1', '/v1/appStoreVersionSubmissions', 'POST'] as const
}

export function getPostV1AppStoreVersionSubmissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreVersionSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersionSubmissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreVersionSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appStoreVersionSubmissions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[0]
          options?: Parameters<typeof client.v1.appStoreVersionSubmissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppStoreVersionSubmissionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AppStoreVersionSubmissionsIdMutationKey() {
  return ['v1', '/v1/appStoreVersionSubmissions/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreVersionSubmissionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreVersionSubmissions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreVersionSubmissionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersionSubmissions(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreVersionSubmissionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreVersionSubmissions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appStoreVersionSubmissions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AppStoreVersionSubmissionsIdMutationOptions<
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

export function getPostV1AppStoreVersionsMutationKey() {
  return ['v1', '/v1/appStoreVersions', 'POST'] as const
}

export function getPostV1AppStoreVersionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.appStoreVersions.post>[0]
      options?: Parameters<typeof client.v1.appStoreVersions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AppStoreVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AppStoreVersions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.appStoreVersions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.appStoreVersions.post>[0]
          options?: Parameters<typeof client.v1.appStoreVersions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AppStoreVersionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}', params, keyArgs] as const
}

export function getV1AppStoreVersionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1AppStoreVersionsIdMutationKey() {
  return ['v1', '/v1/appStoreVersions/{id}', 'DELETE'] as const
}

export function getDeleteV1AppStoreVersionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreVersions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppStoreVersionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppStoreVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AppStoreVersionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1AppStoreVersionsIdMutationKey() {
  return ['v1', '/v1/appStoreVersions/{id}', 'PATCH'] as const
}

export function getPatchV1AppStoreVersionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreVersions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreVersionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.appStoreVersions(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreVersionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AppStoreVersionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1AppStoreVersionsIdAgeRatingDeclarationQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/ageRatingDeclaration', params, keyArgs] as const
}

export function getV1AppStoreVersionsIdAgeRatingDeclarationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdAgeRatingDeclarationQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdAgeRatingDeclarationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .ageRatingDeclaration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsIdAgeRatingDeclaration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAgeRatingDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdAgeRatingDeclarationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsIdAgeRatingDeclaration<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAgeRatingDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['ageRatingDeclaration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdAgeRatingDeclarationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdAppStoreReviewDetailQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/appStoreReviewDetail', params, keyArgs] as const
}

export function getV1AppStoreVersionsIdAppStoreReviewDetailQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdAppStoreReviewDetailQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdAppStoreReviewDetailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .appStoreReviewDetail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsIdAppStoreReviewDetail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAppStoreReviewDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdAppStoreReviewDetailQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsIdAppStoreReviewDetail<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAppStoreReviewDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreReviewDetail']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdAppStoreReviewDetailQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/appStoreVersionLocalizations', params, keyArgs] as const
}

export function getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .appStoreVersionLocalizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsIdAppStoreVersionLocalizations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsIdAppStoreVersionLocalizations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionLocalizations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdAppStoreVersionLocalizationsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/appStoreVersionPhasedRelease', params, keyArgs] as const
}

export function getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .appStoreVersionPhasedRelease.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsIdAppStoreVersionPhasedRelease<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsIdAppStoreVersionPhasedRelease<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionPhasedRelease']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdAppStoreVersionPhasedReleaseQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/appStoreVersionSubmission', params, keyArgs] as const
}

export function getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .appStoreVersionSubmission.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsIdAppStoreVersionSubmission<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsIdAppStoreVersionSubmission<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['appStoreVersionSubmission']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdAppStoreVersionSubmissionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdBuildQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/build', params, keyArgs] as const
}

export function getV1AppStoreVersionsIdBuildQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdBuildQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdBuildQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdBuildQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdBuildQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdIdfaDeclarationQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/idfaDeclaration', params, keyArgs] as const
}

export function getV1AppStoreVersionsIdIdfaDeclarationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdIdfaDeclarationQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdIdfaDeclarationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .idfaDeclaration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsIdIdfaDeclaration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdIdfaDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdIdfaDeclarationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsIdIdfaDeclaration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdIdfaDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.appStoreVersions>['idfaDeclaration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdIdfaDeclarationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppStoreVersionsIdRelationshipsBuildQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
) {
  return ['v1', '/v1/appStoreVersions/{id}/relationships/build', params] as const
}

export function getV1AppStoreVersionsIdRelationshipsBuildQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdRelationshipsBuildQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdRelationshipsBuildQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .relationships.build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsIdRelationshipsBuild<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdRelationshipsBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdRelationshipsBuildQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsIdRelationshipsBuild<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdRelationshipsBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdRelationshipsBuildQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1AppStoreVersionsIdRelationshipsBuildMutationKey() {
  return ['v1', '/v1/appStoreVersions/{id}/relationships/build', 'PATCH'] as const
}

export function getPatchV1AppStoreVersionsIdRelationshipsBuildMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.appStoreVersions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppStoreVersionsIdRelationshipsBuildMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .relationships.build.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppStoreVersionsIdRelationshipsBuild<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.appStoreVersions>['relationships']['build']['patch']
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
  const mutationDefaults = getPatchV1AppStoreVersionsIdRelationshipsBuildMutationOptions<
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

export function getV1AppStoreVersionsIdRoutingAppCoverageQueryKey(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/appStoreVersions/{id}/routingAppCoverage', params, keyArgs] as const
}

export function getV1AppStoreVersionsIdRoutingAppCoverageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppStoreVersionsIdRoutingAppCoverageQueryKey>
  >({
    queryKey: getV1AppStoreVersionsIdRoutingAppCoverageQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .appStoreVersions(params)
        .routingAppCoverage.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppStoreVersionsIdRoutingAppCoverage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdRoutingAppCoverageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppStoreVersionsIdRoutingAppCoverageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppStoreVersionsIdRoutingAppCoverage<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.appStoreVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppStoreVersionsIdRoutingAppCoverageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.appStoreVersions>['routingAppCoverage']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppStoreVersionsIdRoutingAppCoverageQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsQueryKey(options?: Parameters<typeof client.v1.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps', keyArgs] as const
}

export function getV1AppsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.apps.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsQueryKey>
  >({
    queryKey: getV1AppsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.apps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Apps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Apps<
  TData = Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.apps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppsIdQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}', params, keyArgs] as const
}

export function getV1AppsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdQueryKey>
  >({
    queryKey: getV1AppsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1AppsIdMutationKey() {
  return ['v1', '/v1/apps/{id}', 'PATCH'] as const
}

export function getPatchV1AppsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.apps>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.apps>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1AppsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.apps(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1AppsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.apps>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.apps>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1AppsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AppsIdAppInfosQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/appInfos', params, keyArgs] as const
}

export function getV1AppsIdAppInfosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdAppInfosQueryKey>
  >({
    queryKey: getV1AppsIdAppInfosQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .appInfos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdAppInfos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdAppInfosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsIdAppInfosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppsIdAppInfos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appInfos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdAppInfosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['appInfos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsIdAppInfosQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppsIdAppStoreVersionsQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/appStoreVersions', params, keyArgs] as const
}

export function getV1AppsIdAppStoreVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdAppStoreVersionsQueryKey>
  >({
    queryKey: getV1AppsIdAppStoreVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .appStoreVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdAppStoreVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdAppStoreVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdAppStoreVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdAppStoreVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdAppStoreVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['appStoreVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdAppStoreVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdAvailableTerritoriesQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/availableTerritories', params, keyArgs] as const
}

export function getV1AppsIdAvailableTerritoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdAvailableTerritoriesQueryKey>
  >({
    queryKey: getV1AppsIdAvailableTerritoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .availableTerritories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdAvailableTerritories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdAvailableTerritoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdAvailableTerritoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdAvailableTerritories<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdAvailableTerritoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['availableTerritories']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdAvailableTerritoriesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdBetaAppLocalizationsQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaAppLocalizations', params, keyArgs] as const
}

export function getV1AppsIdBetaAppLocalizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdBetaAppLocalizationsQueryKey>
  >({
    queryKey: getV1AppsIdBetaAppLocalizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .betaAppLocalizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdBetaAppLocalizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBetaAppLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdBetaAppLocalizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdBetaAppLocalizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBetaAppLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppLocalizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdBetaAppLocalizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdBetaAppReviewDetailQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaAppReviewDetail', params, keyArgs] as const
}

export function getV1AppsIdBetaAppReviewDetailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdBetaAppReviewDetailQueryKey>
  >({
    queryKey: getV1AppsIdBetaAppReviewDetailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .betaAppReviewDetail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdBetaAppReviewDetail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBetaAppReviewDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdBetaAppReviewDetailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdBetaAppReviewDetail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBetaAppReviewDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaAppReviewDetail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdBetaAppReviewDetailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdBetaGroupsQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaGroups', params, keyArgs] as const
}

export function getV1AppsIdBetaGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdBetaGroupsQueryKey>
  >({
    queryKey: getV1AppsIdBetaGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .betaGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdBetaGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBetaGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsIdBetaGroupsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppsIdBetaGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBetaGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsIdBetaGroupsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppsIdBetaLicenseAgreementQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/betaLicenseAgreement', params, keyArgs] as const
}

export function getV1AppsIdBetaLicenseAgreementQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdBetaLicenseAgreementQueryKey>
  >({
    queryKey: getV1AppsIdBetaLicenseAgreementQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .betaLicenseAgreement.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdBetaLicenseAgreement<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBetaLicenseAgreementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdBetaLicenseAgreementQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdBetaLicenseAgreement<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBetaLicenseAgreementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['betaLicenseAgreement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdBetaLicenseAgreementQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdBuildsQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/builds', params, keyArgs] as const
}

export function getV1AppsIdBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdBuildsQueryKey>
  >({
    queryKey: getV1AppsIdBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsIdBuildsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppsIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsIdBuildsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppsIdEndUserLicenseAgreementQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/endUserLicenseAgreement', params, keyArgs] as const
}

export function getV1AppsIdEndUserLicenseAgreementQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdEndUserLicenseAgreementQueryKey>
  >({
    queryKey: getV1AppsIdEndUserLicenseAgreementQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .endUserLicenseAgreement.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdEndUserLicenseAgreement<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdEndUserLicenseAgreementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdEndUserLicenseAgreementQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdEndUserLicenseAgreement<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdEndUserLicenseAgreementQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['endUserLicenseAgreement']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdEndUserLicenseAgreementQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdGameCenterEnabledVersionsQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/gameCenterEnabledVersions', params, keyArgs] as const
}

export function getV1AppsIdGameCenterEnabledVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdGameCenterEnabledVersionsQueryKey>
  >({
    queryKey: getV1AppsIdGameCenterEnabledVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .gameCenterEnabledVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdGameCenterEnabledVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdGameCenterEnabledVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdGameCenterEnabledVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdGameCenterEnabledVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdGameCenterEnabledVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['gameCenterEnabledVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdGameCenterEnabledVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdInAppPurchasesQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/inAppPurchases', params, keyArgs] as const
}

export function getV1AppsIdInAppPurchasesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdInAppPurchasesQueryKey>
  >({
    queryKey: getV1AppsIdInAppPurchasesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .inAppPurchases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdInAppPurchases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdInAppPurchasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdInAppPurchasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdInAppPurchases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdInAppPurchasesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['inAppPurchases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdInAppPurchasesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdPerfPowerMetricsQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/perfPowerMetrics', params, keyArgs] as const
}

export function getV1AppsIdPerfPowerMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdPerfPowerMetricsQueryKey>
  >({
    queryKey: getV1AppsIdPerfPowerMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .perfPowerMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdPerfPowerMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdPerfPowerMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdPerfPowerMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdPerfPowerMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdPerfPowerMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['perfPowerMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdPerfPowerMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdPreOrderQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/preOrder', params, keyArgs] as const
}

export function getV1AppsIdPreOrderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdPreOrderQueryKey>
  >({
    queryKey: getV1AppsIdPreOrderQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .preOrder.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdPreOrder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdPreOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsIdPreOrderQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppsIdPreOrder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preOrder']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdPreOrderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['preOrder']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsIdPreOrderQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1AppsIdPreReleaseVersionsQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/preReleaseVersions', params, keyArgs] as const
}

export function getV1AppsIdPreReleaseVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdPreReleaseVersionsQueryKey>
  >({
    queryKey: getV1AppsIdPreReleaseVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .preReleaseVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdPreReleaseVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdPreReleaseVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1AppsIdPreReleaseVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1AppsIdPreReleaseVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdPreReleaseVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['preReleaseVersions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1AppsIdPreReleaseVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1AppsIdPricesQueryKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{id}/prices', params, keyArgs] as const
}

export function getV1AppsIdPricesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AppsIdPricesQueryKey>
  >({
    queryKey: getV1AppsIdPricesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .apps(params)
        .prices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1AppsIdPrices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdPricesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1AppsIdPricesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1AppsIdPrices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.apps>['prices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1AppsIdPricesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.apps>['prices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1AppsIdPricesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1AppsIdRelationshipsBetaTestersMutationKey() {
  return ['v1', '/v1/apps/{id}/relationships/betaTesters', 'DELETE'] as const
}

export function getDeleteV1AppsIdRelationshipsBetaTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.apps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AppsIdRelationshipsBetaTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .apps(params)
        .relationships.betaTesters.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AppsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.apps>['relationships']['betaTesters']['delete']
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
  const mutationDefaults = getDeleteV1AppsIdRelationshipsBetaTestersMutationOptions<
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

export function getV1BetaAppLocalizationsQueryKey(
  options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppLocalizations', keyArgs] as const
}

export function getV1BetaAppLocalizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaAppLocalizationsQueryKey>
  >({
    queryKey: getV1BetaAppLocalizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.betaAppLocalizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaAppLocalizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BetaAppLocalizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaAppLocalizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaAppLocalizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaAppLocalizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BetaAppLocalizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BetaAppLocalizationsMutationKey() {
  return ['v1', '/v1/betaAppLocalizations', 'POST'] as const
}

export function getPostV1BetaAppLocalizationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaAppLocalizations.post>[0]
      options?: Parameters<typeof client.v1.betaAppLocalizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaAppLocalizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaAppLocalizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaAppLocalizations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaAppLocalizations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.betaAppLocalizations.post>[0]
          options?: Parameters<typeof client.v1.betaAppLocalizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BetaAppLocalizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaAppLocalizationsIdQueryKey(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppLocalizations/{id}', params, keyArgs] as const
}

export function getV1BetaAppLocalizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaAppLocalizationsIdQueryKey>
  >({
    queryKey: getV1BetaAppLocalizationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaAppLocalizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaAppLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppLocalizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaAppLocalizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaAppLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppLocalizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaAppLocalizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1BetaAppLocalizationsIdMutationKey() {
  return ['v1', '/v1/betaAppLocalizations/{id}', 'DELETE'] as const
}

export function getDeleteV1BetaAppLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaAppLocalizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaAppLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaAppLocalizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaAppLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BetaAppLocalizationsIdMutationOptions<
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

export function getPatchV1BetaAppLocalizationsIdMutationKey() {
  return ['v1', '/v1/betaAppLocalizations/{id}', 'PATCH'] as const
}

export function getPatchV1BetaAppLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaAppLocalizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaAppLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaAppLocalizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaAppLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1BetaAppLocalizationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1BetaAppLocalizationsIdAppQueryKey(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppLocalizations/{id}/app', params, keyArgs] as const
}

export function getV1BetaAppLocalizationsIdAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaAppLocalizationsIdAppQueryKey>
  >({
    queryKey: getV1BetaAppLocalizationsIdAppQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaAppLocalizations(params)
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaAppLocalizationsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppLocalizationsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaAppLocalizationsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaAppLocalizationsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppLocalizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppLocalizationsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppLocalizations>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaAppLocalizationsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaAppReviewDetailsQueryKey(
  options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewDetails', keyArgs] as const
}

export function getV1BetaAppReviewDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>['error'], null>,
>(options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaAppReviewDetailsQueryKey>
  >({
    queryKey: getV1BetaAppReviewDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.betaAppReviewDetails.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaAppReviewDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1BetaAppReviewDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaAppReviewDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaAppReviewDetails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.betaAppReviewDetails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1BetaAppReviewDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BetaAppReviewDetailsIdQueryKey(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewDetails/{id}', params, keyArgs] as const
}

export function getV1BetaAppReviewDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaAppReviewDetailsIdQueryKey>
  >({
    queryKey: getV1BetaAppReviewDetailsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaAppReviewDetails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaAppReviewDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaAppReviewDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaAppReviewDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaAppReviewDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1BetaAppReviewDetailsIdMutationKey() {
  return ['v1', '/v1/betaAppReviewDetails/{id}', 'PATCH'] as const
}

export function getPatchV1BetaAppReviewDetailsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaAppReviewDetails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaAppReviewDetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaAppReviewDetails(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaAppReviewDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1BetaAppReviewDetailsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1BetaAppReviewDetailsIdAppQueryKey(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewDetails/{id}/app', params, keyArgs] as const
}

export function getV1BetaAppReviewDetailsIdAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaAppReviewDetailsIdAppQueryKey>
  >({
    queryKey: getV1BetaAppReviewDetailsIdAppQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaAppReviewDetails(params)
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaAppReviewDetailsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewDetailsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaAppReviewDetailsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaAppReviewDetailsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewDetails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewDetailsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewDetails>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaAppReviewDetailsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaAppReviewSubmissionsQueryKey(
  options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewSubmissions', keyArgs] as const
}

export function getV1BetaAppReviewSubmissionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaAppReviewSubmissionsQueryKey>
  >({
    queryKey: getV1BetaAppReviewSubmissionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.betaAppReviewSubmissions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaAppReviewSubmissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1BetaAppReviewSubmissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaAppReviewSubmissions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewSubmissionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.betaAppReviewSubmissions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1BetaAppReviewSubmissionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BetaAppReviewSubmissionsMutationKey() {
  return ['v1', '/v1/betaAppReviewSubmissions', 'POST'] as const
}

export function getPostV1BetaAppReviewSubmissionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[0]
      options?: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaAppReviewSubmissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaAppReviewSubmissions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaAppReviewSubmissions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaAppReviewSubmissions.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[0]
          options?: Parameters<typeof client.v1.betaAppReviewSubmissions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BetaAppReviewSubmissionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaAppReviewSubmissionsIdQueryKey(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewSubmissions/{id}', params, keyArgs] as const
}

export function getV1BetaAppReviewSubmissionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaAppReviewSubmissionsIdQueryKey>
  >({
    queryKey: getV1BetaAppReviewSubmissionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaAppReviewSubmissions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaAppReviewSubmissionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewSubmissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaAppReviewSubmissionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaAppReviewSubmissionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewSubmissionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaAppReviewSubmissionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaAppReviewSubmissionsIdBuildQueryKey(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaAppReviewSubmissions/{id}/build', params, keyArgs] as const
}

export function getV1BetaAppReviewSubmissionsIdBuildQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaAppReviewSubmissionsIdBuildQueryKey>
  >({
    queryKey: getV1BetaAppReviewSubmissionsIdBuildQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaAppReviewSubmissions(params)
        .build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaAppReviewSubmissionsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewSubmissionsIdBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaAppReviewSubmissionsIdBuildQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaAppReviewSubmissionsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaAppReviewSubmissions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaAppReviewSubmissionsIdBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaAppReviewSubmissions>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaAppReviewSubmissionsIdBuildQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaBuildLocalizationsQueryKey(
  options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaBuildLocalizations', keyArgs] as const
}

export function getV1BetaBuildLocalizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaBuildLocalizationsQueryKey>
  >({
    queryKey: getV1BetaBuildLocalizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.betaBuildLocalizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaBuildLocalizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaBuildLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BetaBuildLocalizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaBuildLocalizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaBuildLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaBuildLocalizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BetaBuildLocalizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BetaBuildLocalizationsMutationKey() {
  return ['v1', '/v1/betaBuildLocalizations', 'POST'] as const
}

export function getPostV1BetaBuildLocalizationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaBuildLocalizations.post>[0]
      options?: Parameters<typeof client.v1.betaBuildLocalizations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaBuildLocalizationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaBuildLocalizations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaBuildLocalizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaBuildLocalizations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.betaBuildLocalizations.post>[0]
          options?: Parameters<typeof client.v1.betaBuildLocalizations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BetaBuildLocalizationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaBuildLocalizationsIdQueryKey(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaBuildLocalizations/{id}', params, keyArgs] as const
}

export function getV1BetaBuildLocalizationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaBuildLocalizationsIdQueryKey>
  >({
    queryKey: getV1BetaBuildLocalizationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaBuildLocalizations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaBuildLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaBuildLocalizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaBuildLocalizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaBuildLocalizationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaBuildLocalizationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaBuildLocalizationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1BetaBuildLocalizationsIdMutationKey() {
  return ['v1', '/v1/betaBuildLocalizations/{id}', 'DELETE'] as const
}

export function getDeleteV1BetaBuildLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaBuildLocalizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaBuildLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaBuildLocalizations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaBuildLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BetaBuildLocalizationsIdMutationOptions<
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

export function getPatchV1BetaBuildLocalizationsIdMutationKey() {
  return ['v1', '/v1/betaBuildLocalizations/{id}', 'PATCH'] as const
}

export function getPatchV1BetaBuildLocalizationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaBuildLocalizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaBuildLocalizationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaBuildLocalizations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaBuildLocalizationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1BetaBuildLocalizationsIdMutationOptions<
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

export function getV1BetaBuildLocalizationsIdBuildQueryKey(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaBuildLocalizations/{id}/build', params, keyArgs] as const
}

export function getV1BetaBuildLocalizationsIdBuildQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaBuildLocalizationsIdBuildQueryKey>
  >({
    queryKey: getV1BetaBuildLocalizationsIdBuildQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaBuildLocalizations(params)
        .build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaBuildLocalizationsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaBuildLocalizationsIdBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaBuildLocalizationsIdBuildQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaBuildLocalizationsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaBuildLocalizations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaBuildLocalizationsIdBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaBuildLocalizations>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaBuildLocalizationsIdBuildQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaGroupsQueryKey(options?: Parameters<typeof client.v1.betaGroups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups', keyArgs] as const
}

export function getV1BetaGroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.betaGroups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaGroupsQueryKey>
  >({
    queryKey: getV1BetaGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.betaGroups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaGroups<
  TData = Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BetaGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaGroups<
  TData = Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.betaGroups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaGroups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BetaGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BetaGroupsMutationKey() {
  return ['v1', '/v1/betaGroups', 'POST'] as const
}

export function getPostV1BetaGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.betaGroups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaGroups.post>[0]
      options?: Parameters<typeof client.v1.betaGroups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaGroups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.betaGroups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.betaGroups.post>[0]
          options?: Parameters<typeof client.v1.betaGroups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BetaGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaGroupsIdQueryKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}', params, keyArgs] as const
}

export function getV1BetaGroupsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaGroupsIdQueryKey>
  >({
    queryKey: getV1BetaGroupsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BetaGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaGroupsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BetaGroupsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1BetaGroupsIdMutationKey() {
  return ['v1', '/v1/betaGroups/{id}', 'DELETE'] as const
}

export function getDeleteV1BetaGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaGroups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.betaGroups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BetaGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1BetaGroupsIdMutationKey() {
  return ['v1', '/v1/betaGroups/{id}', 'PATCH'] as const
}

export function getPatchV1BetaGroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaGroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaGroups(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaGroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.betaGroups>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1BetaGroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaGroupsIdAppQueryKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/app', params, keyArgs] as const
}

export function getV1BetaGroupsIdAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaGroupsIdAppQueryKey>
  >({
    queryKey: getV1BetaGroupsIdAppQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaGroupsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BetaGroupsIdAppQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaGroupsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BetaGroupsIdAppQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BetaGroupsIdBetaTestersQueryKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/betaTesters', params, keyArgs] as const
}

export function getV1BetaGroupsIdBetaTestersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaGroupsIdBetaTestersQueryKey>
  >({
    queryKey: getV1BetaGroupsIdBetaTestersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .betaTesters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaGroupsIdBetaTesters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdBetaTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaGroupsIdBetaTestersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaGroupsIdBetaTesters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdBetaTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['betaTesters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaGroupsIdBetaTestersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaGroupsIdBuildsQueryKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/builds', params, keyArgs] as const
}

export function getV1BetaGroupsIdBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaGroupsIdBuildsQueryKey>
  >({
    queryKey: getV1BetaGroupsIdBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaGroupsIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaGroupsIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaGroupsIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaGroups>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaGroupsIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaGroupsIdRelationshipsBetaTestersQueryKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/relationships/betaTesters', params, keyArgs] as const
}

export function getV1BetaGroupsIdRelationshipsBetaTestersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaGroupsIdRelationshipsBetaTestersQueryKey>
  >({
    queryKey: getV1BetaGroupsIdRelationshipsBetaTestersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .relationships.betaTesters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaGroupsIdRelationshipsBetaTesters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdRelationshipsBetaTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaGroupsIdRelationshipsBetaTestersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaGroupsIdRelationshipsBetaTesters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdRelationshipsBetaTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaGroupsIdRelationshipsBetaTestersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BetaGroupsIdRelationshipsBetaTestersMutationKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/betaTesters', 'POST'] as const
}

export function getPostV1BetaGroupsIdRelationshipsBetaTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaGroupsIdRelationshipsBetaTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .relationships.betaTesters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaGroupsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['post']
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
  const mutationDefaults = getPostV1BetaGroupsIdRelationshipsBetaTestersMutationOptions<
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

export function getDeleteV1BetaGroupsIdRelationshipsBetaTestersMutationKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/betaTesters', 'DELETE'] as const
}

export function getDeleteV1BetaGroupsIdRelationshipsBetaTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaGroupsIdRelationshipsBetaTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .relationships.betaTesters.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaGroupsIdRelationshipsBetaTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.betaGroups>['relationships']['betaTesters']['delete']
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
  const mutationDefaults = getDeleteV1BetaGroupsIdRelationshipsBetaTestersMutationOptions<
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

export function getV1BetaGroupsIdRelationshipsBuildsQueryKey(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaGroups/{id}/relationships/builds', params, keyArgs] as const
}

export function getV1BetaGroupsIdRelationshipsBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaGroupsIdRelationshipsBuildsQueryKey>
  >({
    queryKey: getV1BetaGroupsIdRelationshipsBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .relationships.builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaGroupsIdRelationshipsBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdRelationshipsBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaGroupsIdRelationshipsBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaGroupsIdRelationshipsBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaGroupsIdRelationshipsBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaGroupsIdRelationshipsBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BetaGroupsIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/builds', 'POST'] as const
}

export function getPostV1BetaGroupsIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaGroupsIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .relationships.builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaGroupsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['post']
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
  const mutationDefaults = getPostV1BetaGroupsIdRelationshipsBuildsMutationOptions<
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

export function getDeleteV1BetaGroupsIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/betaGroups/{id}/relationships/builds', 'DELETE'] as const
}

export function getDeleteV1BetaGroupsIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaGroups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaGroupsIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaGroups(params)
        .relationships.builds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaGroupsIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaGroups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.betaGroups>['relationships']['builds']['delete']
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
  const mutationDefaults = getDeleteV1BetaGroupsIdRelationshipsBuildsMutationOptions<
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

export function getV1BetaLicenseAgreementsQueryKey(
  options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaLicenseAgreements', keyArgs] as const
}

export function getV1BetaLicenseAgreementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaLicenseAgreementsQueryKey>
  >({
    queryKey: getV1BetaLicenseAgreementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.betaLicenseAgreements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaLicenseAgreements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaLicenseAgreementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BetaLicenseAgreementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaLicenseAgreements<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaLicenseAgreements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaLicenseAgreementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaLicenseAgreements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BetaLicenseAgreementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BetaLicenseAgreementsIdQueryKey(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaLicenseAgreements/{id}', params, keyArgs] as const
}

export function getV1BetaLicenseAgreementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaLicenseAgreementsIdQueryKey>
  >({
    queryKey: getV1BetaLicenseAgreementsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaLicenseAgreements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaLicenseAgreementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaLicenseAgreementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaLicenseAgreementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaLicenseAgreementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaLicenseAgreementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaLicenseAgreementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1BetaLicenseAgreementsIdMutationKey() {
  return ['v1', '/v1/betaLicenseAgreements/{id}', 'PATCH'] as const
}

export function getPatchV1BetaLicenseAgreementsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaLicenseAgreements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BetaLicenseAgreementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaLicenseAgreements(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BetaLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1BetaLicenseAgreementsIdMutationOptions<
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

export function getV1BetaLicenseAgreementsIdAppQueryKey(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaLicenseAgreements/{id}/app', params, keyArgs] as const
}

export function getV1BetaLicenseAgreementsIdAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaLicenseAgreementsIdAppQueryKey>
  >({
    queryKey: getV1BetaLicenseAgreementsIdAppQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaLicenseAgreements(params)
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaLicenseAgreementsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaLicenseAgreementsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaLicenseAgreementsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaLicenseAgreementsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaLicenseAgreements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaLicenseAgreementsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaLicenseAgreements>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaLicenseAgreementsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BetaTesterInvitationsMutationKey() {
  return ['v1', '/v1/betaTesterInvitations', 'POST'] as const
}

export function getPostV1BetaTesterInvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaTesterInvitations.post>[0]
      options?: Parameters<typeof client.v1.betaTesterInvitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaTesterInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaTesterInvitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaTesterInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.betaTesterInvitations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.betaTesterInvitations.post>[0]
          options?: Parameters<typeof client.v1.betaTesterInvitations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BetaTesterInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaTestersQueryKey(
  options?: Parameters<typeof client.v1.betaTesters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters', keyArgs] as const
}

export function getV1BetaTestersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.betaTesters.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaTestersQueryKey>
  >({
    queryKey: getV1BetaTestersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.betaTesters.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaTesters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaTesters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BetaTestersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaTesters<
  TData = Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.betaTesters.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.betaTesters.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BetaTestersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BetaTestersMutationKey() {
  return ['v1', '/v1/betaTesters', 'POST'] as const
}

export function getPostV1BetaTestersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.betaTesters.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.betaTesters.post>[0]
      options?: Parameters<typeof client.v1.betaTesters.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaTesters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaTesters<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.betaTesters.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.betaTesters.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.betaTesters.post>[0]
          options?: Parameters<typeof client.v1.betaTesters.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BetaTestersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaTestersIdQueryKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}', params, keyArgs] as const
}

export function getV1BetaTestersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaTestersIdQueryKey>
  >({
    queryKey: getV1BetaTestersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaTestersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BetaTestersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BetaTestersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BetaTestersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1BetaTestersIdMutationKey() {
  return ['v1', '/v1/betaTesters/{id}', 'DELETE'] as const
}

export function getDeleteV1BetaTestersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaTesters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaTestersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.betaTesters(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaTestersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.betaTesters>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BetaTestersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BetaTestersIdAppsQueryKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/apps', params, keyArgs] as const
}

export function getV1BetaTestersIdAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaTestersIdAppsQueryKey>
  >({
    queryKey: getV1BetaTestersIdAppsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .apps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaTestersIdApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaTestersIdAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaTestersIdApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['apps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['apps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaTestersIdAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaTestersIdBetaGroupsQueryKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/betaGroups', params, keyArgs] as const
}

export function getV1BetaTestersIdBetaGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaTestersIdBetaGroupsQueryKey>
  >({
    queryKey: getV1BetaTestersIdBetaGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .betaGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaTestersIdBetaGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdBetaGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaTestersIdBetaGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaTestersIdBetaGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdBetaGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['betaGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaTestersIdBetaGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaTestersIdBuildsQueryKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/builds', params, keyArgs] as const
}

export function getV1BetaTestersIdBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaTestersIdBuildsQueryKey>
  >({
    queryKey: getV1BetaTestersIdBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaTestersIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaTestersIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaTestersIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.betaTesters>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaTestersIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BetaTestersIdRelationshipsAppsQueryKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/relationships/apps', params, keyArgs] as const
}

export function getV1BetaTestersIdRelationshipsAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaTestersIdRelationshipsAppsQueryKey>
  >({
    queryKey: getV1BetaTestersIdRelationshipsAppsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .relationships.apps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaTestersIdRelationshipsApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdRelationshipsAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaTestersIdRelationshipsAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaTestersIdRelationshipsApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdRelationshipsAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaTestersIdRelationshipsAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1BetaTestersIdRelationshipsAppsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/apps', 'DELETE'] as const
}

export function getDeleteV1BetaTestersIdRelationshipsAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaTesters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaTestersIdRelationshipsAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .relationships.apps.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaTestersIdRelationshipsApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['apps']['delete']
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
  const mutationDefaults = getDeleteV1BetaTestersIdRelationshipsAppsMutationOptions<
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

export function getV1BetaTestersIdRelationshipsBetaGroupsQueryKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/relationships/betaGroups', params, keyArgs] as const
}

export function getV1BetaTestersIdRelationshipsBetaGroupsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaTestersIdRelationshipsBetaGroupsQueryKey>
  >({
    queryKey: getV1BetaTestersIdRelationshipsBetaGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .relationships.betaGroups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaTestersIdRelationshipsBetaGroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdRelationshipsBetaGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaTestersIdRelationshipsBetaGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaTestersIdRelationshipsBetaGroups<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdRelationshipsBetaGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaTestersIdRelationshipsBetaGroupsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BetaTestersIdRelationshipsBetaGroupsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/betaGroups', 'POST'] as const
}

export function getPostV1BetaTestersIdRelationshipsBetaGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaTesters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaTestersIdRelationshipsBetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .relationships.betaGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaTestersIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['post']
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
  const mutationDefaults = getPostV1BetaTestersIdRelationshipsBetaGroupsMutationOptions<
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

export function getDeleteV1BetaTestersIdRelationshipsBetaGroupsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/betaGroups', 'DELETE'] as const
}

export function getDeleteV1BetaTestersIdRelationshipsBetaGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaTesters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaTestersIdRelationshipsBetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .relationships.betaGroups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaTestersIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['betaGroups']['delete']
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
  const mutationDefaults = getDeleteV1BetaTestersIdRelationshipsBetaGroupsMutationOptions<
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

export function getV1BetaTestersIdRelationshipsBuildsQueryKey(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/betaTesters/{id}/relationships/builds', params, keyArgs] as const
}

export function getV1BetaTestersIdRelationshipsBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BetaTestersIdRelationshipsBuildsQueryKey>
  >({
    queryKey: getV1BetaTestersIdRelationshipsBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .relationships.builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BetaTestersIdRelationshipsBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdRelationshipsBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BetaTestersIdRelationshipsBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BetaTestersIdRelationshipsBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BetaTestersIdRelationshipsBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BetaTestersIdRelationshipsBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BetaTestersIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/builds', 'POST'] as const
}

export function getPostV1BetaTestersIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaTesters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BetaTestersIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .relationships.builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BetaTestersIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['post']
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
  const mutationDefaults = getPostV1BetaTestersIdRelationshipsBuildsMutationOptions<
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

export function getDeleteV1BetaTestersIdRelationshipsBuildsMutationKey() {
  return ['v1', '/v1/betaTesters/{id}/relationships/builds', 'DELETE'] as const
}

export function getDeleteV1BetaTestersIdRelationshipsBuildsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.betaTesters>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BetaTestersIdRelationshipsBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .betaTesters(params)
        .relationships.builds.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BetaTestersIdRelationshipsBuilds<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.betaTesters>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.betaTesters>['relationships']['builds']['delete']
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
  const mutationDefaults = getDeleteV1BetaTestersIdRelationshipsBuildsMutationOptions<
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

export function getV1BuildBetaDetailsQueryKey(
  options?: Parameters<typeof client.v1.buildBetaDetails.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/buildBetaDetails', keyArgs] as const
}

export function getV1BuildBetaDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.buildBetaDetails.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildBetaDetailsQueryKey>
  >({
    queryKey: getV1BuildBetaDetailsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.buildBetaDetails.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildBetaDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildBetaDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.buildBetaDetails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BuildBetaDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BuildBetaDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.buildBetaDetails.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildBetaDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.buildBetaDetails.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BuildBetaDetailsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BuildBetaDetailsIdQueryKey(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/buildBetaDetails/{id}', params, keyArgs] as const
}

export function getV1BuildBetaDetailsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildBetaDetailsIdQueryKey>
  >({
    queryKey: getV1BuildBetaDetailsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .buildBetaDetails(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildBetaDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildBetaDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildBetaDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildBetaDetailsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildBetaDetailsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildBetaDetailsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1BuildBetaDetailsIdMutationKey() {
  return ['v1', '/v1/buildBetaDetails/{id}', 'PATCH'] as const
}

export function getPatchV1BuildBetaDetailsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.buildBetaDetails>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BuildBetaDetailsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.buildBetaDetails(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BuildBetaDetailsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1BuildBetaDetailsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1BuildBetaDetailsIdBuildQueryKey(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/buildBetaDetails/{id}/build', params, keyArgs] as const
}

export function getV1BuildBetaDetailsIdBuildQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildBetaDetailsIdBuildQueryKey>
  >({
    queryKey: getV1BuildBetaDetailsIdBuildQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .buildBetaDetails(params)
        .build.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildBetaDetailsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildBetaDetailsIdBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildBetaDetailsIdBuildQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildBetaDetailsIdBuild<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.buildBetaDetails>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildBetaDetailsIdBuildQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.buildBetaDetails>['build']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildBetaDetailsIdBuildQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BuildBetaNotificationsMutationKey() {
  return ['v1', '/v1/buildBetaNotifications', 'POST'] as const
}

export function getPostV1BuildBetaNotificationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.buildBetaNotifications.post>[0]
      options?: Parameters<typeof client.v1.buildBetaNotifications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BuildBetaNotificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.buildBetaNotifications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BuildBetaNotifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.buildBetaNotifications.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.buildBetaNotifications.post>[0]
          options?: Parameters<typeof client.v1.buildBetaNotifications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BuildBetaNotificationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BuildsQueryKey(options?: Parameters<typeof client.v1.builds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds', keyArgs] as const
}

export function getV1BuildsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.builds.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.builds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsQueryKey>
  >({
    queryKey: getV1BuildsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.builds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Builds<
  TData = Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.builds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.builds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BuildsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Builds<
  TData = Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.builds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.builds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.builds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BuildsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BuildsIdQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}', params, keyArgs] as const
}

export function getV1BuildsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdQueryKey>
  >({
    queryKey: getV1BuildsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BuildsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BuildsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BuildsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1BuildsIdMutationKey() {
  return ['v1', '/v1/builds/{id}', 'PATCH'] as const
}

export function getPatchV1BuildsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.builds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.builds>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.builds>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BuildsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.builds(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BuildsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.builds>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.builds>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1BuildsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BuildsIdAppQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/app', params, keyArgs] as const
}

export function getV1BuildsIdAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdAppQueryKey>
  >({
    queryKey: getV1BuildsIdAppQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BuildsIdAppQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BuildsIdAppQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BuildsIdAppEncryptionDeclarationQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/appEncryptionDeclaration', params, keyArgs] as const
}

export function getV1BuildsIdAppEncryptionDeclarationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdAppEncryptionDeclarationQueryKey>
  >({
    queryKey: getV1BuildsIdAppEncryptionDeclarationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .appEncryptionDeclaration.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdAppEncryptionDeclaration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdAppEncryptionDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdAppEncryptionDeclarationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdAppEncryptionDeclaration<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdAppEncryptionDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['appEncryptionDeclaration']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdAppEncryptionDeclarationQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BuildsIdAppStoreVersionQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/appStoreVersion', params, keyArgs] as const
}

export function getV1BuildsIdAppStoreVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdAppStoreVersionQueryKey>
  >({
    queryKey: getV1BuildsIdAppStoreVersionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .appStoreVersion.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdAppStoreVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdAppStoreVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdAppStoreVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdAppStoreVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdAppStoreVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['appStoreVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdAppStoreVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BuildsIdBetaAppReviewSubmissionQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/betaAppReviewSubmission', params, keyArgs] as const
}

export function getV1BuildsIdBetaAppReviewSubmissionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdBetaAppReviewSubmissionQueryKey>
  >({
    queryKey: getV1BuildsIdBetaAppReviewSubmissionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .betaAppReviewSubmission.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdBetaAppReviewSubmission<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdBetaAppReviewSubmissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdBetaAppReviewSubmissionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdBetaAppReviewSubmission<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdBetaAppReviewSubmissionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaAppReviewSubmission']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdBetaAppReviewSubmissionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BuildsIdBetaBuildLocalizationsQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/betaBuildLocalizations', params, keyArgs] as const
}

export function getV1BuildsIdBetaBuildLocalizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdBetaBuildLocalizationsQueryKey>
  >({
    queryKey: getV1BuildsIdBetaBuildLocalizationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .betaBuildLocalizations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdBetaBuildLocalizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdBetaBuildLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdBetaBuildLocalizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdBetaBuildLocalizations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdBetaBuildLocalizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['betaBuildLocalizations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdBetaBuildLocalizationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BuildsIdBuildBetaDetailQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/buildBetaDetail', params, keyArgs] as const
}

export function getV1BuildsIdBuildBetaDetailQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdBuildBetaDetailQueryKey>
  >({
    queryKey: getV1BuildsIdBuildBetaDetailQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .buildBetaDetail.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdBuildBetaDetail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdBuildBetaDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdBuildBetaDetailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdBuildBetaDetail<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdBuildBetaDetailQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['buildBetaDetail']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdBuildBetaDetailQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BuildsIdDiagnosticSignaturesQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/diagnosticSignatures', params, keyArgs] as const
}

export function getV1BuildsIdDiagnosticSignaturesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdDiagnosticSignaturesQueryKey>
  >({
    queryKey: getV1BuildsIdDiagnosticSignaturesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .diagnosticSignatures.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdDiagnosticSignatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdDiagnosticSignaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdDiagnosticSignaturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdDiagnosticSignatures<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdDiagnosticSignaturesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['diagnosticSignatures']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdDiagnosticSignaturesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BuildsIdIconsQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/icons', params, keyArgs] as const
}

export function getV1BuildsIdIconsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdIconsQueryKey>
  >({
    queryKey: getV1BuildsIdIconsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .icons.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdIcons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdIconsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BuildsIdIconsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdIcons<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['icons']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdIconsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['icons']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BuildsIdIconsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BuildsIdIndividualTestersQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/individualTesters', params, keyArgs] as const
}

export function getV1BuildsIdIndividualTestersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdIndividualTestersQueryKey>
  >({
    queryKey: getV1BuildsIdIndividualTestersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .individualTesters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdIndividualTesters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdIndividualTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdIndividualTestersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdIndividualTesters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['individualTesters']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdIndividualTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['individualTesters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdIndividualTestersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BuildsIdPerfPowerMetricsQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/perfPowerMetrics', params, keyArgs] as const
}

export function getV1BuildsIdPerfPowerMetricsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdPerfPowerMetricsQueryKey>
  >({
    queryKey: getV1BuildsIdPerfPowerMetricsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .perfPowerMetrics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdPerfPowerMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdPerfPowerMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdPerfPowerMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdPerfPowerMetrics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdPerfPowerMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['perfPowerMetrics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdPerfPowerMetricsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BuildsIdPreReleaseVersionQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/preReleaseVersion', params, keyArgs] as const
}

export function getV1BuildsIdPreReleaseVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdPreReleaseVersionQueryKey>
  >({
    queryKey: getV1BuildsIdPreReleaseVersionQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .preReleaseVersion.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdPreReleaseVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdPreReleaseVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdPreReleaseVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdPreReleaseVersion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdPreReleaseVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.builds>['preReleaseVersion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdPreReleaseVersionQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
) {
  return ['v1', '/v1/builds/{id}/relationships/appEncryptionDeclaration', params] as const
}

export function getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryKey>
  >({
    queryKey: getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .relationships.appEncryptionDeclaration.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdRelationshipsAppEncryptionDeclaration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.builds
              >['relationships']['appEncryptionDeclaration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdRelationshipsAppEncryptionDeclaration<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.builds
              >['relationships']['appEncryptionDeclaration']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdRelationshipsAppEncryptionDeclarationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/appEncryptionDeclaration', 'PATCH'] as const
}

export function getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.builds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(params)
        .relationships.appEncryptionDeclaration.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BuildsIdRelationshipsAppEncryptionDeclaration<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['appEncryptionDeclaration']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.builds
              >['relationships']['appEncryptionDeclaration']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v1.builds
            >['relationships']['appEncryptionDeclaration']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v1.builds
            >['relationships']['appEncryptionDeclaration']['patch']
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
  const mutationDefaults = getPatchV1BuildsIdRelationshipsAppEncryptionDeclarationMutationOptions<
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

export function getPostV1BuildsIdRelationshipsBetaGroupsMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/betaGroups', 'POST'] as const
}

export function getPostV1BuildsIdRelationshipsBetaGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.builds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BuildsIdRelationshipsBetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(params)
        .relationships.betaGroups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BuildsIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['post']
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
  const mutationDefaults = getPostV1BuildsIdRelationshipsBetaGroupsMutationOptions<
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

export function getDeleteV1BuildsIdRelationshipsBetaGroupsMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/betaGroups', 'DELETE'] as const
}

export function getDeleteV1BuildsIdRelationshipsBetaGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.builds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BuildsIdRelationshipsBetaGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(params)
        .relationships.betaGroups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BuildsIdRelationshipsBetaGroups<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.builds>['relationships']['betaGroups']['delete']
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
  const mutationDefaults = getDeleteV1BuildsIdRelationshipsBetaGroupsMutationOptions<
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

export function getV1BuildsIdRelationshipsIndividualTestersQueryKey(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/builds/{id}/relationships/individualTesters', params, keyArgs] as const
}

export function getV1BuildsIdRelationshipsIndividualTestersQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BuildsIdRelationshipsIndividualTestersQueryKey>
  >({
    queryKey: getV1BuildsIdRelationshipsIndividualTestersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .builds(params)
        .relationships.individualTesters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BuildsIdRelationshipsIndividualTesters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdRelationshipsIndividualTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BuildsIdRelationshipsIndividualTestersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BuildsIdRelationshipsIndividualTesters<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BuildsIdRelationshipsIndividualTestersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BuildsIdRelationshipsIndividualTestersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1BuildsIdRelationshipsIndividualTestersMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/individualTesters', 'POST'] as const
}

export function getPostV1BuildsIdRelationshipsIndividualTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.builds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BuildsIdRelationshipsIndividualTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(params)
        .relationships.individualTesters.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BuildsIdRelationshipsIndividualTesters<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['post']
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
  const mutationDefaults = getPostV1BuildsIdRelationshipsIndividualTestersMutationOptions<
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

export function getDeleteV1BuildsIdRelationshipsIndividualTestersMutationKey() {
  return ['v1', '/v1/builds/{id}/relationships/individualTesters', 'DELETE'] as const
}

export function getDeleteV1BuildsIdRelationshipsIndividualTestersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.builds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BuildsIdRelationshipsIndividualTestersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .builds(params)
        .relationships.individualTesters.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BuildsIdRelationshipsIndividualTesters<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.builds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.builds>['relationships']['individualTesters']['delete']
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
  const mutationDefaults = getDeleteV1BuildsIdRelationshipsIndividualTestersMutationOptions<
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

export function getPostV1BundleIdCapabilitiesMutationKey() {
  return ['v1', '/v1/bundleIdCapabilities', 'POST'] as const
}

export function getPostV1BundleIdCapabilitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.bundleIdCapabilities.post>[0]
      options?: Parameters<typeof client.v1.bundleIdCapabilities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BundleIdCapabilitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIdCapabilities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BundleIdCapabilities<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.bundleIdCapabilities.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.bundleIdCapabilities.post>[0]
          options?: Parameters<typeof client.v1.bundleIdCapabilities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BundleIdCapabilitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1BundleIdCapabilitiesIdMutationKey() {
  return ['v1', '/v1/bundleIdCapabilities/{id}', 'DELETE'] as const
}

export function getDeleteV1BundleIdCapabilitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bundleIdCapabilities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BundleIdCapabilitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIdCapabilities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BundleIdCapabilitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bundleIdCapabilities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BundleIdCapabilitiesIdMutationOptions<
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

export function getPatchV1BundleIdCapabilitiesIdMutationKey() {
  return ['v1', '/v1/bundleIdCapabilities/{id}', 'PATCH'] as const
}

export function getPatchV1BundleIdCapabilitiesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bundleIdCapabilities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BundleIdCapabilitiesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIdCapabilities(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BundleIdCapabilitiesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bundleIdCapabilities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bundleIdCapabilities>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1BundleIdCapabilitiesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1BundleIdsQueryKey(options?: Parameters<typeof client.v1.bundleIds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds', keyArgs] as const
}

export function getV1BundleIdsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.bundleIds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1BundleIdsQueryKey>
  >({
    queryKey: getV1BundleIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.bundleIds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1BundleIds<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bundleIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BundleIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BundleIds<
  TData = Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bundleIds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.bundleIds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BundleIdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1BundleIdsMutationKey() {
  return ['v1', '/v1/bundleIds', 'POST'] as const
}

export function getPostV1BundleIdsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.bundleIds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.bundleIds.post>[0]
      options?: Parameters<typeof client.v1.bundleIds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1BundleIdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1BundleIds<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.bundleIds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.bundleIds.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.bundleIds.post>[0]
          options?: Parameters<typeof client.v1.bundleIds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1BundleIdsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BundleIdsIdQueryKey(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}', params, keyArgs] as const
}

export function getV1BundleIdsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BundleIdsIdQueryKey>
  >({
    queryKey: getV1BundleIdsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .bundleIds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BundleIdsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BundleIdsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BundleIdsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BundleIdsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1BundleIdsIdMutationKey() {
  return ['v1', '/v1/bundleIds/{id}', 'DELETE'] as const
}

export function getDeleteV1BundleIdsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bundleIds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1BundleIdsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIds(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1BundleIdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bundleIds>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1BundleIdsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1BundleIdsIdMutationKey() {
  return ['v1', '/v1/bundleIds/{id}', 'PATCH'] as const
}

export function getPatchV1BundleIdsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.bundleIds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1BundleIdsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.bundleIds(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1BundleIdsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.bundleIds>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1BundleIdsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1BundleIdsIdAppQueryKey(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}/app', params, keyArgs] as const
}

export function getV1BundleIdsIdAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BundleIdsIdAppQueryKey>
  >({
    queryKey: getV1BundleIdsIdAppQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .bundleIds(params)
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BundleIdsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1BundleIdsIdAppQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1BundleIdsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1BundleIdsIdAppQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1BundleIdsIdBundleIdCapabilitiesQueryKey(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}/bundleIdCapabilities', params, keyArgs] as const
}

export function getV1BundleIdsIdBundleIdCapabilitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BundleIdsIdBundleIdCapabilitiesQueryKey>
  >({
    queryKey: getV1BundleIdsIdBundleIdCapabilitiesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .bundleIds(params)
        .bundleIdCapabilities.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BundleIdsIdBundleIdCapabilities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsIdBundleIdCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BundleIdsIdBundleIdCapabilitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BundleIdsIdBundleIdCapabilities<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsIdBundleIdCapabilitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['bundleIdCapabilities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BundleIdsIdBundleIdCapabilitiesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1BundleIdsIdProfilesQueryKey(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/bundleIds/{id}/profiles', params, keyArgs] as const
}

export function getV1BundleIdsIdProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1BundleIdsIdProfilesQueryKey>
  >({
    queryKey: getV1BundleIdsIdProfilesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .bundleIds(params)
        .profiles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1BundleIdsIdProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsIdProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1BundleIdsIdProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1BundleIdsIdProfiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.bundleIds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1BundleIdsIdProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.bundleIds>['profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1BundleIdsIdProfilesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1CertificatesQueryKey(
  options?: Parameters<typeof client.v1.certificates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/certificates', keyArgs] as const
}

export function getV1CertificatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.certificates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1CertificatesQueryKey>
  >({
    queryKey: getV1CertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.certificates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Certificates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Certificates<
  TData = Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.certificates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.certificates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CertificatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1CertificatesMutationKey() {
  return ['v1', '/v1/certificates', 'POST'] as const
}

export function getPostV1CertificatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.certificates.post>[0]
      options?: Parameters<typeof client.v1.certificates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Certificates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.certificates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.certificates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.certificates.post>[0]
          options?: Parameters<typeof client.v1.certificates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CertificatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1CertificatesIdQueryKey(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/certificates/{id}', params, keyArgs] as const
}

export function getV1CertificatesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1CertificatesIdQueryKey>
  >({
    queryKey: getV1CertificatesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .certificates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1CertificatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1CertificatesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1CertificatesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1CertificatesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.certificates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1CertificatesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1CertificatesIdMutationKey() {
  return ['v1', '/v1/certificates/{id}', 'DELETE'] as const
}

export function getDeleteV1CertificatesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.certificates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1CertificatesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.certificates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1CertificatesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.certificates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.certificates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.certificates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1CertificatesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DevicesQueryKey(options?: Parameters<typeof client.v1.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/devices', keyArgs] as const
}

export function getV1DevicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.devices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DevicesQueryKey>
  >({
    queryKey: getV1DevicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.devices.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Devices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Devices<
  TData = Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.devices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.devices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DevicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1DevicesMutationKey() {
  return ['v1', '/v1/devices', 'POST'] as const
}

export function getPostV1DevicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.devices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.devices.post>[0]
      options?: Parameters<typeof client.v1.devices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.devices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Devices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.devices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.devices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.devices.post>[0]
          options?: Parameters<typeof client.v1.devices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DevicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DevicesIdQueryKey(
  params: Parameters<typeof client.v1.devices>[0],
  options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/devices/{id}', params, keyArgs] as const
}

export function getV1DevicesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.devices>[0],
  options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DevicesIdQueryKey>
  >({
    queryKey: getV1DevicesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .devices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.devices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DevicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DevicesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.devices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.devices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DevicesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.devices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DevicesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1DevicesIdMutationKey() {
  return ['v1', '/v1/devices/{id}', 'PATCH'] as const
}

export function getPatchV1DevicesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.devices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.devices>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.devices>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DevicesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.devices(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DevicesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.devices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.devices>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.devices>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.devices>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DevicesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DiagnosticSignaturesIdLogsQueryKey(
  params: Parameters<typeof client.v1.diagnosticSignatures>[0],
  options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/diagnosticSignatures/{id}/logs', params, keyArgs] as const
}

export function getV1DiagnosticSignaturesIdLogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.diagnosticSignatures>[0],
  options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DiagnosticSignaturesIdLogsQueryKey>
  >({
    queryKey: getV1DiagnosticSignaturesIdLogsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .diagnosticSignatures(params)
        .logs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DiagnosticSignaturesIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.diagnosticSignatures>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DiagnosticSignaturesIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DiagnosticSignaturesIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DiagnosticSignaturesIdLogs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.diagnosticSignatures>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DiagnosticSignaturesIdLogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.diagnosticSignatures>['logs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DiagnosticSignaturesIdLogsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1EndUserLicenseAgreementsMutationKey() {
  return ['v1', '/v1/endUserLicenseAgreements', 'POST'] as const
}

export function getPostV1EndUserLicenseAgreementsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.endUserLicenseAgreements.post>[0]
      options?: Parameters<typeof client.v1.endUserLicenseAgreements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EndUserLicenseAgreementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.endUserLicenseAgreements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EndUserLicenseAgreements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.endUserLicenseAgreements.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.endUserLicenseAgreements.post>[0]
          options?: Parameters<typeof client.v1.endUserLicenseAgreements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1EndUserLicenseAgreementsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EndUserLicenseAgreementsIdQueryKey(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/endUserLicenseAgreements/{id}', params, keyArgs] as const
}

export function getV1EndUserLicenseAgreementsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EndUserLicenseAgreementsIdQueryKey>
  >({
    queryKey: getV1EndUserLicenseAgreementsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .endUserLicenseAgreements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1EndUserLicenseAgreementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EndUserLicenseAgreementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1EndUserLicenseAgreementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1EndUserLicenseAgreementsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EndUserLicenseAgreementsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1EndUserLicenseAgreementsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1EndUserLicenseAgreementsIdMutationKey() {
  return ['v1', '/v1/endUserLicenseAgreements/{id}', 'DELETE'] as const
}

export function getDeleteV1EndUserLicenseAgreementsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.endUserLicenseAgreements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EndUserLicenseAgreementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.endUserLicenseAgreements(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EndUserLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1EndUserLicenseAgreementsIdMutationOptions<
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

export function getPatchV1EndUserLicenseAgreementsIdMutationKey() {
  return ['v1', '/v1/endUserLicenseAgreements/{id}', 'PATCH'] as const
}

export function getPatchV1EndUserLicenseAgreementsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.endUserLicenseAgreements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1EndUserLicenseAgreementsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.endUserLicenseAgreements(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1EndUserLicenseAgreementsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.endUserLicenseAgreements>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1EndUserLicenseAgreementsIdMutationOptions<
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

export function getV1EndUserLicenseAgreementsIdTerritoriesQueryKey(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/endUserLicenseAgreements/{id}/territories', params, keyArgs] as const
}

export function getV1EndUserLicenseAgreementsIdTerritoriesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EndUserLicenseAgreementsIdTerritoriesQueryKey>
  >({
    queryKey: getV1EndUserLicenseAgreementsIdTerritoriesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .endUserLicenseAgreements(params)
        .territories.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1EndUserLicenseAgreementsIdTerritories<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EndUserLicenseAgreementsIdTerritoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1EndUserLicenseAgreementsIdTerritoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1EndUserLicenseAgreementsIdTerritories<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.endUserLicenseAgreements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1EndUserLicenseAgreementsIdTerritoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.endUserLicenseAgreements>['territories']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1EndUserLicenseAgreementsIdTerritoriesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1FinanceReportsQueryKey(
  options: Parameters<typeof client.v1.financeReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/financeReports', keyArgs] as const
}

export function getV1FinanceReportsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.financeReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financeReports.get>>['error'], null>,
>(options: Parameters<typeof client.v1.financeReports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.financeReports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1FinanceReportsQueryKey>
  >({
    queryKey: getV1FinanceReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.financeReports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1FinanceReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.financeReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financeReports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.financeReports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1FinanceReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.financeReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1FinanceReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1FinanceReports<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.financeReports.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.financeReports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.financeReports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1FinanceReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.financeReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1FinanceReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryKey(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/gameCenterEnabledVersions/{id}/compatibleVersions', params, keyArgs] as const
}

export function getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryKey>
  >({
    queryKey: getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(params)
        .compatibleVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1GameCenterEnabledVersionsIdCompatibleVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1GameCenterEnabledVersionsIdCompatibleVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.gameCenterEnabledVersions>['compatibleVersions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1GameCenterEnabledVersionsIdCompatibleVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryKey(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: Parameters<
    ReturnType<
      typeof client.v1.gameCenterEnabledVersions
    >['relationships']['compatibleVersions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    params,
    keyArgs,
  ] as const
}

export function getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: Parameters<
    ReturnType<
      typeof client.v1.gameCenterEnabledVersions
    >['relationships']['compatibleVersions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.gameCenterEnabledVersions
          >['relationships']['compatibleVersions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryKey>
  >({
    queryKey: getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(params)
        .relationships.compatibleVersions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.v1.gameCenterEnabledVersions
      >['relationships']['compatibleVersions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        typeof client.v1.gameCenterEnabledVersions
      >['relationships']['compatibleVersions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey() {
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    'POST',
  ] as const
}

export function getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.gameCenterEnabledVersions
          >['relationships']['compatibleVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(params)
        .relationships.compatibleVersions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v1.gameCenterEnabledVersions
            >['relationships']['compatibleVersions']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v1.gameCenterEnabledVersions
            >['relationships']['compatibleVersions']['post']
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
    getPostV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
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

export function getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey() {
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    'DELETE',
  ] as const
}

export function getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.gameCenterEnabledVersions
          >['relationships']['compatibleVersions']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(params)
        .relationships.compatibleVersions.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v1.gameCenterEnabledVersions
            >['relationships']['compatibleVersions']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v1.gameCenterEnabledVersions
            >['relationships']['compatibleVersions']['delete']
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
    getDeleteV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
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

export function getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey() {
  return [
    'v1',
    '/v1/gameCenterEnabledVersions/{id}/relationships/compatibleVersions',
    'PATCH',
  ] as const
}

export function getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v1.gameCenterEnabledVersions
          >['relationships']['compatibleVersions']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .gameCenterEnabledVersions(params)
        .relationships.compatibleVersions.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v1.gameCenterEnabledVersions
        >['relationships']['compatibleVersions']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.gameCenterEnabledVersions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v1.gameCenterEnabledVersions
              >['relationships']['compatibleVersions']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v1.gameCenterEnabledVersions
            >['relationships']['compatibleVersions']['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v1.gameCenterEnabledVersions
            >['relationships']['compatibleVersions']['patch']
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
    getPatchV1GameCenterEnabledVersionsIdRelationshipsCompatibleVersionsMutationOptions<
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

export function getPostV1IdfaDeclarationsMutationKey() {
  return ['v1', '/v1/idfaDeclarations', 'POST'] as const
}

export function getPostV1IdfaDeclarationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.idfaDeclarations.post>[0]
      options?: Parameters<typeof client.v1.idfaDeclarations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1IdfaDeclarationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.idfaDeclarations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1IdfaDeclarations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.idfaDeclarations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.idfaDeclarations.post>[0]
          options?: Parameters<typeof client.v1.idfaDeclarations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1IdfaDeclarationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1IdfaDeclarationsIdMutationKey() {
  return ['v1', '/v1/idfaDeclarations/{id}', 'DELETE'] as const
}

export function getDeleteV1IdfaDeclarationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.idfaDeclarations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1IdfaDeclarationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.idfaDeclarations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1IdfaDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.idfaDeclarations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1IdfaDeclarationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1IdfaDeclarationsIdMutationKey() {
  return ['v1', '/v1/idfaDeclarations/{id}', 'PATCH'] as const
}

export function getPatchV1IdfaDeclarationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.idfaDeclarations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1IdfaDeclarationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.idfaDeclarations(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1IdfaDeclarationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.idfaDeclarations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.idfaDeclarations>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.idfaDeclarations>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1IdfaDeclarationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1InAppPurchasesIdQueryKey(
  params: Parameters<typeof client.v1.inAppPurchases>[0],
  options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/inAppPurchases/{id}', params, keyArgs] as const
}

export function getV1InAppPurchasesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.inAppPurchases>[0],
  options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1InAppPurchasesIdQueryKey>
  >({
    queryKey: getV1InAppPurchasesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .inAppPurchases(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1InAppPurchasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.inAppPurchases>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InAppPurchasesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1InAppPurchasesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1InAppPurchasesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.inAppPurchases>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.inAppPurchases>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1InAppPurchasesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.inAppPurchases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1InAppPurchasesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PreReleaseVersionsQueryKey(
  options?: Parameters<typeof client.v1.preReleaseVersions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions', keyArgs] as const
}

export function getV1PreReleaseVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.preReleaseVersions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PreReleaseVersionsQueryKey>
  >({
    queryKey: getV1PreReleaseVersionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.preReleaseVersions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PreReleaseVersions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PreReleaseVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.preReleaseVersions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PreReleaseVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PreReleaseVersions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.preReleaseVersions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PreReleaseVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.preReleaseVersions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PreReleaseVersionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PreReleaseVersionsIdQueryKey(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions/{id}', params, keyArgs] as const
}

export function getV1PreReleaseVersionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PreReleaseVersionsIdQueryKey>
  >({
    queryKey: getV1PreReleaseVersionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .preReleaseVersions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PreReleaseVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PreReleaseVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PreReleaseVersionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PreReleaseVersionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PreReleaseVersionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PreReleaseVersionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PreReleaseVersionsIdAppQueryKey(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions/{id}/app', params, keyArgs] as const
}

export function getV1PreReleaseVersionsIdAppQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PreReleaseVersionsIdAppQueryKey>
  >({
    queryKey: getV1PreReleaseVersionsIdAppQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .preReleaseVersions(params)
        .app.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PreReleaseVersionsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PreReleaseVersionsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PreReleaseVersionsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PreReleaseVersionsIdApp<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PreReleaseVersionsIdAppQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['app']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PreReleaseVersionsIdAppQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PreReleaseVersionsIdBuildsQueryKey(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/preReleaseVersions/{id}/builds', params, keyArgs] as const
}

export function getV1PreReleaseVersionsIdBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PreReleaseVersionsIdBuildsQueryKey>
  >({
    queryKey: getV1PreReleaseVersionsIdBuildsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .preReleaseVersions(params)
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PreReleaseVersionsIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PreReleaseVersionsIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PreReleaseVersionsIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PreReleaseVersionsIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.preReleaseVersions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PreReleaseVersionsIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.preReleaseVersions>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PreReleaseVersionsIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ProfilesQueryKey(options?: Parameters<typeof client.v1.profiles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles', keyArgs] as const
}

export function getV1ProfilesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.profiles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProfilesQueryKey>
  >({
    queryKey: getV1ProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.profiles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Profiles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Profiles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.profiles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.profiles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ProfilesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ProfilesMutationKey() {
  return ['v1', '/v1/profiles', 'POST'] as const
}

export function getPostV1ProfilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.profiles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.profiles.post>[0]
      options?: Parameters<typeof client.v1.profiles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ProfilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.profiles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Profiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.profiles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.profiles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.profiles.post>[0]
          options?: Parameters<typeof client.v1.profiles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ProfilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProfilesIdQueryKey(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}', params, keyArgs] as const
}

export function getV1ProfilesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProfilesIdQueryKey>
  >({
    queryKey: getV1ProfilesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .profiles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ProfilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1ProfilesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ProfilesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1ProfilesIdMutationKey() {
  return ['v1', '/v1/profiles/{id}', 'DELETE'] as const
}

export function getDeleteV1ProfilesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.profiles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1ProfilesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.profiles(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1ProfilesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.profiles>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1ProfilesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProfilesIdBundleIdQueryKey(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}/bundleId', params, keyArgs] as const
}

export function getV1ProfilesIdBundleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProfilesIdBundleIdQueryKey>
  >({
    queryKey: getV1ProfilesIdBundleIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .profiles(params)
        .bundleId.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProfilesIdBundleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesIdBundleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProfilesIdBundleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProfilesIdBundleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['bundleId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesIdBundleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['bundleId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProfilesIdBundleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ProfilesIdCertificatesQueryKey(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}/certificates', params, keyArgs] as const
}

export function getV1ProfilesIdCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProfilesIdCertificatesQueryKey>
  >({
    queryKey: getV1ProfilesIdCertificatesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .profiles(params)
        .certificates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProfilesIdCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesIdCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProfilesIdCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProfilesIdCertificates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['certificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesIdCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['certificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProfilesIdCertificatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1ProfilesIdDevicesQueryKey(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/profiles/{id}/devices', params, keyArgs] as const
}

export function getV1ProfilesIdDevicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1ProfilesIdDevicesQueryKey>
  >({
    queryKey: getV1ProfilesIdDevicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .profiles(params)
        .devices.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1ProfilesIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1ProfilesIdDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1ProfilesIdDevices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.profiles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.profiles>['devices']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1ProfilesIdDevicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.profiles>['devices']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1ProfilesIdDevicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1RoutingAppCoveragesMutationKey() {
  return ['v1', '/v1/routingAppCoverages', 'POST'] as const
}

export function getPostV1RoutingAppCoveragesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.routingAppCoverages.post>[0]
      options?: Parameters<typeof client.v1.routingAppCoverages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RoutingAppCoveragesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.routingAppCoverages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RoutingAppCoverages<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.routingAppCoverages.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.routingAppCoverages.post>[0]
          options?: Parameters<typeof client.v1.routingAppCoverages.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RoutingAppCoveragesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RoutingAppCoveragesIdQueryKey(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/routingAppCoverages/{id}', params, keyArgs] as const
}

export function getV1RoutingAppCoveragesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RoutingAppCoveragesIdQueryKey>
  >({
    queryKey: getV1RoutingAppCoveragesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .routingAppCoverages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RoutingAppCoveragesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RoutingAppCoveragesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1RoutingAppCoveragesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RoutingAppCoveragesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RoutingAppCoveragesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1RoutingAppCoveragesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1RoutingAppCoveragesIdMutationKey() {
  return ['v1', '/v1/routingAppCoverages/{id}', 'DELETE'] as const
}

export function getDeleteV1RoutingAppCoveragesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.routingAppCoverages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RoutingAppCoveragesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.routingAppCoverages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RoutingAppCoveragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1RoutingAppCoveragesIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1RoutingAppCoveragesIdMutationKey() {
  return ['v1', '/v1/routingAppCoverages/{id}', 'PATCH'] as const
}

export function getPatchV1RoutingAppCoveragesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.routingAppCoverages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1RoutingAppCoveragesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.routingAppCoverages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1RoutingAppCoveragesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.routingAppCoverages>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.routingAppCoverages>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.routingAppCoverages>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1RoutingAppCoveragesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1SalesReportsQueryKey(
  options: Parameters<typeof client.v1.salesReports.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/salesReports', keyArgs] as const
}

export function getV1SalesReportsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReports.get>>['error'], null>,
>(options: Parameters<typeof client.v1.salesReports.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SalesReportsQueryKey>
  >({
    queryKey: getV1SalesReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.salesReports.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1SalesReports<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.salesReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1SalesReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1SalesReports<
  TData = Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.salesReports.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.salesReports.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1SalesReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.salesReports.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1SalesReportsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1TerritoriesQueryKey(
  options?: Parameters<typeof client.v1.territories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/territories', keyArgs] as const
}

export function getV1TerritoriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.territories.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.territories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1TerritoriesQueryKey>
  >({
    queryKey: getV1TerritoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.territories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Territories<
  TData = Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.territories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TerritoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.territories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1TerritoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Territories<
  TData = Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.territories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.territories.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1TerritoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.territories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1TerritoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UserInvitationsQueryKey(
  options?: Parameters<typeof client.v1.userInvitations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userInvitations', keyArgs] as const
}

export function getV1UserInvitationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.userInvitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.userInvitations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.userInvitations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserInvitationsQueryKey>
  >({
    queryKey: getV1UserInvitationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.userInvitations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.userInvitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.userInvitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.userInvitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UserInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UserInvitations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.userInvitations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.userInvitations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserInvitationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.userInvitations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UserInvitationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1UserInvitationsMutationKey() {
  return ['v1', '/v1/userInvitations', 'POST'] as const
}

export function getPostV1UserInvitationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.userInvitations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.userInvitations.post>[0]
      options?: Parameters<typeof client.v1.userInvitations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UserInvitationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.userInvitations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UserInvitations<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.userInvitations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.userInvitations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.userInvitations.post>[0]
          options?: Parameters<typeof client.v1.userInvitations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UserInvitationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UserInvitationsIdQueryKey(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userInvitations/{id}', params, keyArgs] as const
}

export function getV1UserInvitationsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserInvitationsIdQueryKey>
  >({
    queryKey: getV1UserInvitationsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .userInvitations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserInvitationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserInvitationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UserInvitationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UserInvitationsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserInvitationsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UserInvitationsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1UserInvitationsIdMutationKey() {
  return ['v1', '/v1/userInvitations/{id}', 'DELETE'] as const
}

export function getDeleteV1UserInvitationsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.userInvitations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UserInvitationsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.userInvitations(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UserInvitationsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.userInvitations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1UserInvitationsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1UserInvitationsIdVisibleAppsQueryKey(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/userInvitations/{id}/visibleApps', params, keyArgs] as const
}

export function getV1UserInvitationsIdVisibleAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UserInvitationsIdVisibleAppsQueryKey>
  >({
    queryKey: getV1UserInvitationsIdVisibleAppsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .userInvitations(params)
        .visibleApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UserInvitationsIdVisibleApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserInvitationsIdVisibleAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UserInvitationsIdVisibleAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UserInvitationsIdVisibleApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.userInvitations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UserInvitationsIdVisibleAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.userInvitations>['visibleApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UserInvitationsIdVisibleAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1UsersQueryKey(options?: Parameters<typeof client.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users', keyArgs] as const
}

export function getV1UsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersQueryKey>
  >({
    queryKey: getV1UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Users<
  TData = Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1UsersIdQueryKey(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{id}', params, keyArgs] as const
}

export function getV1UsersIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersIdQueryKey>
  >({
    queryKey: getV1UsersIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1UsersId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1UsersIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1UsersIdMutationKey() {
  return ['v1', '/v1/users/{id}', 'DELETE'] as const
}

export function getDeleteV1UsersIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1UsersIdMutationKey() {
  return ['v1', '/v1/users/{id}', 'PATCH'] as const
}

export function getPatchV1UsersIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.users>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.users>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1UsersIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.users(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1UsersId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.users>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.users>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1UsersIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UsersIdRelationshipsVisibleAppsQueryKey(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{id}/relationships/visibleApps', params, keyArgs] as const
}

export function getV1UsersIdRelationshipsVisibleAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<
    ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersIdRelationshipsVisibleAppsQueryKey>
  >({
    queryKey: getV1UsersIdRelationshipsVisibleAppsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .users(params)
        .relationships.visibleApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersIdRelationshipsVisibleApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersIdRelationshipsVisibleAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UsersIdRelationshipsVisibleAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UsersIdRelationshipsVisibleApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersIdRelationshipsVisibleAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v1.users>['relationships']['visibleApps']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UsersIdRelationshipsVisibleAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1UsersIdRelationshipsVisibleAppsMutationKey() {
  return ['v1', '/v1/users/{id}/relationships/visibleApps', 'POST'] as const
}

export function getPostV1UsersIdRelationshipsVisibleAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UsersIdRelationshipsVisibleAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(params)
        .relationships.visibleApps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.users>['relationships']['visibleApps']['post']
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
  const mutationDefaults = getPostV1UsersIdRelationshipsVisibleAppsMutationOptions<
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

export function getDeleteV1UsersIdRelationshipsVisibleAppsMutationKey() {
  return ['v1', '/v1/users/{id}/relationships/visibleApps', 'DELETE'] as const
}

export function getDeleteV1UsersIdRelationshipsVisibleAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UsersIdRelationshipsVisibleAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(params)
        .relationships.visibleApps.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.users>['relationships']['visibleApps']['delete']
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
  const mutationDefaults = getDeleteV1UsersIdRelationshipsVisibleAppsMutationOptions<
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

export function getPatchV1UsersIdRelationshipsVisibleAppsMutationKey() {
  return ['v1', '/v1/users/{id}/relationships/visibleApps', 'PATCH'] as const
}

export function getPatchV1UsersIdRelationshipsVisibleAppsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1UsersIdRelationshipsVisibleAppsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .users(params)
        .relationships.visibleApps.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1UsersIdRelationshipsVisibleApps<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.users>['relationships']['visibleApps']['patch']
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
  const mutationDefaults = getPatchV1UsersIdRelationshipsVisibleAppsMutationOptions<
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

export function getV1UsersIdVisibleAppsQueryKey(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/users/{id}/visibleApps', params, keyArgs] as const
}

export function getV1UsersIdVisibleAppsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1UsersIdVisibleAppsQueryKey>
  >({
    queryKey: getV1UsersIdVisibleAppsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .users(params)
        .visibleApps.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1UsersIdVisibleApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersIdVisibleAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1UsersIdVisibleAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1UsersIdVisibleApps<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.users>['visibleApps']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1UsersIdVisibleAppsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.users>['visibleApps']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1UsersIdVisibleAppsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
