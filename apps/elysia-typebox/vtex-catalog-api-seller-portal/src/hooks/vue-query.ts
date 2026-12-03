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

export function getApiKey() {
  return ['api'] as const
}

export function getApiCatalogSellerPortalBrandsQueryKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/brands', keyArgs] as const
}

export function getApiCatalogSellerPortalBrandsQueryOptions(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['get']>[0],
) {
  return {
    queryKey: getApiCatalogSellerPortalBrandsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['catalog-seller-portal'].brands.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSellerPortalBrandsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSellerPortalBrandsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['catalog-seller-portal'].brands.get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0]>,
) {
  return ['api', '/api/catalog-seller-portal/brands/{brandId}', toValue(params)] as const
}

export function getApiCatalogSellerPortalBrandsBrandIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0]>,
  options: Parameters<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSellerPortalBrandsBrandIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .brands(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSellerPortalBrandsBrandIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSellerPortalBrandsBrandIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['catalog-seller-portal']
          .brands(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0]>) {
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
        .brands(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiCatalogSellerPortalCategoryTreeQueryOptions(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>[0],
) {
  return {
    queryKey: getApiCatalogSellerPortalCategoryTreeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['catalog-seller-portal']['category-tree'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSellerPortalCategoryTreeQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSellerPortalCategoryTreeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['catalog-seller-portal']['category-tree'].get({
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.api)['catalog-seller-portal']['category-tree']['put']
            >[0]
            options: Parameters<
              (typeof client.api)['catalog-seller-portal']['category-tree']['put']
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['categories']>[0]
  >,
) {
  return [
    'api',
    '/api/catalog-seller-portal/category-tree/categories/{categoryId}',
    toValue(params),
  ] as const
}

export function getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['categories']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['categories']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['catalog-seller-portal']['category-tree']
        .categories(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['categories']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['catalog-seller-portal']['category-tree']
          .categories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
) {
  return ['api', '/api/catalog-seller-portal/products/{param}', toValue(params)] as const
}

export function getApiCatalogSellerPortalProductsParamQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSellerPortalProductsParamQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .products(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSellerPortalProductsParamQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSellerPortalProductsParamQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiCatalogSellerPortalProductsProductIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
) {
  return ['api', '/api/catalog-seller-portal/products/{productId}', toValue(params)] as const
}

export function getApiCatalogSellerPortalProductsProductIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSellerPortalProductsProductIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .products(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSellerPortalProductsProductIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getApiCatalogSellerPortalProductsProductIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
) {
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
        .products(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
              >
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
) {
  return [
    'api',
    '/api/catalog-seller-portal/products/{productId}/description',
    toValue(params),
  ] as const
}

export function getApiCatalogSellerPortalProductsProductIdDescriptionQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
  options: Parameters<
    ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getApiCatalogSellerPortalProductsProductIdDescriptionQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['catalog-seller-portal']
        .products(toValue(params))
        .description.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getApiCatalogSellerPortalProductsProductIdDescriptionQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getApiCatalogSellerPortalProductsProductIdDescriptionQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(toValue(params))
          .description.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
) {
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
        .products(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getApiCatalogSellerPortalSkusSearchQueryOptions(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>[0],
) {
  return {
    queryKey: getApiCatalogSellerPortalSkusSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['catalog-seller-portal'].skus._search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSellerPortalSkusSearchQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSellerPortalSkusSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['catalog-seller-portal'].skus._search.get({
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

export function getApiCatalogSellerPortalSkusIdsQueryKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/skus/ids', keyArgs] as const
}

export function getApiCatalogSellerPortalSkusIdsQueryOptions(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>[0],
) {
  return {
    queryKey: getApiCatalogSellerPortalSkusIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api['catalog-seller-portal'].skus.ids.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiCatalogSellerPortalSkusIdsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getApiCatalogSellerPortalSkusIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api['catalog-seller-portal'].skus.ids.get({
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
