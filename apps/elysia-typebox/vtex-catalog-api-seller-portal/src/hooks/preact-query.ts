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

export function getApiKey() {
  return ['api'] as const
}

export function getApiCatalogSellerPortalBrandsQueryKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/brands', keyArgs] as const
}

export function getApiCatalogSellerPortalBrandsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSellerPortalBrandsQueryKey>
  >({
    queryKey: getApiCatalogSellerPortalBrandsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['catalog-seller-portal'].brands.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCatalogSellerPortalBrands<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalBrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSellerPortalBrandsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSellerPortalBrands<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalBrandsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSellerPortalBrandsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiCatalogSellerPortalBrandsMutationKey() {
  return ['api', '/api/catalog-seller-portal/brands', 'POST'] as const
}

export function getPostApiCatalogSellerPortalBrandsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[0]
      options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSellerPortalBrandsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['catalog-seller-portal'].brands.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCatalogSellerPortalBrands<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[0]
          options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogSellerPortalBrandsMutationOptions<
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

export function getApiCatalogSellerPortalBrandsBrandIdQueryKey(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0],
) {
  return ['api', '/api/catalog-seller-portal/brands/{brandId}', params] as const
}

export function getApiCatalogSellerPortalBrandsBrandIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0],
  options: Parameters<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSellerPortalBrandsBrandIdQueryKey>
  >({
    queryKey: getApiCatalogSellerPortalBrandsBrandIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .brands(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCatalogSellerPortalBrandsBrandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalBrandsBrandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSellerPortalBrandsBrandIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSellerPortalBrandsBrandId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalBrandsBrandIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSellerPortalBrandsBrandIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiCatalogSellerPortalBrandsBrandIdMutationKey() {
  return ['api', '/api/catalog-seller-portal/brands/{brandId}', 'PUT'] as const
}

export function getPutApiCatalogSellerPortalBrandsBrandIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']>[0]
      options: Parameters<
        ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogSellerPortalBrandsBrandIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .brands(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCatalogSellerPortalBrandsBrandId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']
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
  const mutationDefaults = getPutApiCatalogSellerPortalBrandsBrandIdMutationOptions<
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

export function getApiCatalogSellerPortalCategoryTreeQueryKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/category-tree', keyArgs] as const
}

export function getApiCatalogSellerPortalCategoryTreeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSellerPortalCategoryTreeQueryKey>
  >({
    queryKey: getApiCatalogSellerPortalCategoryTreeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['catalog-seller-portal']['category-tree'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCatalogSellerPortalCategoryTree<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalCategoryTreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSellerPortalCategoryTreeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSellerPortalCategoryTree<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalCategoryTreeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSellerPortalCategoryTreeQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiCatalogSellerPortalCategoryTreeMutationKey() {
  return ['api', '/api/catalog-seller-portal/category-tree', 'PUT'] as const
}

export function getPutApiCatalogSellerPortalCategoryTreeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>[0]
      options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogSellerPortalCategoryTreeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['catalog-seller-portal']['category-tree'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCatalogSellerPortalCategoryTree<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>[0]
          options: Parameters<
            (typeof client.api)['catalog-seller-portal']['category-tree']['put']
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
  const mutationDefaults = getPutApiCatalogSellerPortalCategoryTreeMutationOptions<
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

export function getPostApiCatalogSellerPortalCategoryTreeCategoriesMutationKey() {
  return ['api', '/api/catalog-seller-portal/category-tree/categories', 'POST'] as const
}

export function getPostApiCatalogSellerPortalCategoryTreeCategoriesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
      >[0]
      options: Parameters<
        (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSellerPortalCategoryTreeCategoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['catalog-seller-portal'][
        'category-tree'
      ].categories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCatalogSellerPortalCategoryTreeCategories<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
          >[0]
          options: Parameters<
            (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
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
  const mutationDefaults = getPostApiCatalogSellerPortalCategoryTreeCategoriesMutationOptions<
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

export function getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryKey(
  params: Parameters<
    (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
  >[0],
) {
  return [
    'api',
    '/api/catalog-seller-portal/category-tree/categories/{categoryId}',
    params,
  ] as const
}

export function getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
  >[0],
  options: Parameters<
    ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['categories']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryKey>
  >({
    queryKey: getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['catalog-seller-portal']['category-tree']
        .categories(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCatalogSellerPortalCategoryTreeCategoriesCategoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['categories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSellerPortalCategoryTreeCategoriesCategoryId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api)['catalog-seller-portal']['category-tree']['categories']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['categories']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiCatalogSellerPortalProductsMutationKey() {
  return ['api', '/api/catalog-seller-portal/products', 'POST'] as const
}

export function getPostApiCatalogSellerPortalProductsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[0]
      options: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiCatalogSellerPortalProductsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['catalog-seller-portal'].products.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiCatalogSellerPortalProducts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['products']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['products']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[0]
          options: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiCatalogSellerPortalProductsMutationOptions<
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

export function getApiCatalogSellerPortalProductsParamQueryKey(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
) {
  return ['api', '/api/catalog-seller-portal/products/{param}', params] as const
}

export function getApiCatalogSellerPortalProductsParamQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSellerPortalProductsParamQueryKey>
  >({
    queryKey: getApiCatalogSellerPortalProductsParamQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .products(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCatalogSellerPortalProductsParam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalProductsParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSellerPortalProductsParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSellerPortalProductsParam<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalProductsParamQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSellerPortalProductsParamQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiCatalogSellerPortalProductsProductIdQueryKey(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
) {
  return ['api', '/api/catalog-seller-portal/products/{productId}', params] as const
}

export function getApiCatalogSellerPortalProductsProductIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSellerPortalProductsProductIdQueryKey>
  >({
    queryKey: getApiCatalogSellerPortalProductsProductIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .products(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCatalogSellerPortalProductsProductId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSellerPortalProductsProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSellerPortalProductsProductId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalProductsProductIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSellerPortalProductsProductIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiCatalogSellerPortalProductsProductIdMutationKey() {
  return ['api', '/api/catalog-seller-portal/products/{productId}', 'PUT'] as const
}

export function getPutApiCatalogSellerPortalProductsProductIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogSellerPortalProductsProductIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .products(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCatalogSellerPortalProductsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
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
  const mutationDefaults = getPutApiCatalogSellerPortalProductsProductIdMutationOptions<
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

export function getApiCatalogSellerPortalProductsProductIdDescriptionQueryKey(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
) {
  return ['api', '/api/catalog-seller-portal/products/{productId}/description', params] as const
}

export function getApiCatalogSellerPortalProductsProductIdDescriptionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: Parameters<
    ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSellerPortalProductsProductIdDescriptionQueryKey>
  >({
    queryKey: getApiCatalogSellerPortalProductsProductIdDescriptionQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .products(params)
        .description.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiCatalogSellerPortalProductsProductIdDescription<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api)['catalog-seller-portal']['products']
              >['description']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalProductsProductIdDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSellerPortalProductsProductIdDescriptionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSellerPortalProductsProductIdDescription<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api)['catalog-seller-portal']['products']
              >['description']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalProductsProductIdDescriptionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSellerPortalProductsProductIdDescriptionQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiCatalogSellerPortalProductsProductIdDescriptionMutationKey() {
  return ['api', '/api/catalog-seller-portal/products/{productId}/description', 'PUT'] as const
}

export function getPutApiCatalogSellerPortalProductsProductIdDescriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['put']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiCatalogSellerPortalProductsProductIdDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .products(params)
        .description.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiCatalogSellerPortalProductsProductIdDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.api)['catalog-seller-portal']['products']
              >['description']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.api)['catalog-seller-portal']['products']
            >['description']['put']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client.api)['catalog-seller-portal']['products']
            >['description']['put']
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
  const mutationDefaults = getPutApiCatalogSellerPortalProductsProductIdDescriptionMutationOptions<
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

export function getApiCatalogSellerPortalSkusSearchQueryKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/skus/_search', keyArgs] as const
}

export function getApiCatalogSellerPortalSkusSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSellerPortalSkusSearchQueryKey>
  >({
    queryKey: getApiCatalogSellerPortalSkusSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['catalog-seller-portal'].skus._search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCatalogSellerPortalSkusSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalSkusSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSellerPortalSkusSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSellerPortalSkusSearch<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalSkusSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSellerPortalSkusSearchQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiCatalogSellerPortalSkusIdsQueryKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/skus/ids', keyArgs] as const
}

export function getApiCatalogSellerPortalSkusIdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiCatalogSellerPortalSkusIdsQueryKey>
  >({
    queryKey: getApiCatalogSellerPortalSkusIdsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api['catalog-seller-portal'].skus.ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiCatalogSellerPortalSkusIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalSkusIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiCatalogSellerPortalSkusIdsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiCatalogSellerPortalSkusIds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiCatalogSellerPortalSkusIdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiCatalogSellerPortalSkusIdsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
