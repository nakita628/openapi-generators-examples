import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getGetApiCatalogSellerPortalBrandsKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/brands', keyArgs] as const
}

export function useGetApiCatalogSellerPortalBrands<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalBrandsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal'].brands.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSellerPortalBrands<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalBrandsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal'].brands.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogSellerPortalBrandsKey() {
  return ['api', '/api/catalog-seller-portal/brands', 'POST'] as const
}

export function usePostApiCatalogSellerPortalBrands<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[0]
      options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSellerPortalBrandsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[0]
        options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[0]
            options: Parameters<(typeof client.api)['catalog-seller-portal']['brands']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['catalog-seller-portal'].brands.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogSellerPortalBrandsBrandIdKey(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0],
) {
  return ['api', '/api/catalog-seller-portal/brands/{brandId}', params] as const
}

export function useGetApiCatalogSellerPortalBrandsBrandId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalBrandsBrandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']
          .brands(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSellerPortalBrandsBrandId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalBrandsBrandIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']
          .brands(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogSellerPortalBrandsBrandIdKey() {
  return ['api', '/api/catalog-seller-portal/brands/{brandId}', 'PUT'] as const
}

export function usePutApiCatalogSellerPortalBrandsBrandId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['brands']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogSellerPortalBrandsBrandIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['catalog-seller-portal']['brands']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['catalog-seller-portal']
          .brands(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogSellerPortalCategoryTreeKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/category-tree', keyArgs] as const
}

export function useGetApiCatalogSellerPortalCategoryTree<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalCategoryTreeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['catalog-seller-portal']['category-tree'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSellerPortalCategoryTree<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalCategoryTreeKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['catalog-seller-portal']['category-tree'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogSellerPortalCategoryTreeKey() {
  return ['api', '/api/catalog-seller-portal/category-tree', 'PUT'] as const
}

export function usePutApiCatalogSellerPortalCategoryTree<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>[0]
      options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogSellerPortalCategoryTreeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>[0]
        options: Parameters<(typeof client.api)['catalog-seller-portal']['category-tree']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.api)['catalog-seller-portal']['category-tree']['put']
            >[0]
            options: Parameters<
              (typeof client.api)['catalog-seller-portal']['category-tree']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['catalog-seller-portal']['category-tree'].put(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCatalogSellerPortalCategoryTreeCategoriesKey() {
  return ['api', '/api/catalog-seller-portal/category-tree/categories', 'POST'] as const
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
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
      >[0]
      options: Parameters<
        (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSellerPortalCategoryTreeCategoriesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
        >[0]
        options: Parameters<
          (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
            >[0]
            options: Parameters<
              (typeof client.api)['catalog-seller-portal']['category-tree']['categories']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['catalog-seller-portal'][
          'category-tree'
        ].categories.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdKey(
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

export function useGetApiCatalogSellerPortalCategoryTreeCategoriesCategoryId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['categories']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']['category-tree']
          .categories(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSellerPortalCategoryTreeCategoriesCategoryId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['category-tree']['categories']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalCategoryTreeCategoriesCategoryIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']['category-tree']
          .categories(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCatalogSellerPortalProductsKey() {
  return ['api', '/api/catalog-seller-portal/products', 'POST'] as const
}

export function usePostApiCatalogSellerPortalProducts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['products']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['products']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[0]
      options: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCatalogSellerPortalProductsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['products']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[0]
        options: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[0]
            options: Parameters<(typeof client.api)['catalog-seller-portal']['products']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.api['catalog-seller-portal'].products.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogSellerPortalProductsParamKey(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
) {
  return ['api', '/api/catalog-seller-portal/products/{param}', params] as const
}

export function useGetApiCatalogSellerPortalProductsParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalProductsParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSellerPortalProductsParam<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalProductsParamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSellerPortalProductsProductIdKey(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
) {
  return ['api', '/api/catalog-seller-portal/products/{productId}', params] as const
}

export function useGetApiCatalogSellerPortalProductsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalProductsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSellerPortalProductsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalProductsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogSellerPortalProductsProductIdKey() {
  return ['api', '/api/catalog-seller-portal/products/{productId}', 'PUT'] as const
}

export function usePutApiCatalogSellerPortalProductsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogSellerPortalProductsProductIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogSellerPortalProductsProductIdDescriptionKey(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
) {
  return ['api', '/api/catalog-seller-portal/products/{productId}/description', params] as const
}

export function useGetApiCatalogSellerPortalProductsProductIdDescription<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalProductsProductIdDescriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(params)
          .description.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSellerPortalProductsProductIdDescription<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalProductsProductIdDescriptionKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(params)
          .description.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutApiCatalogSellerPortalProductsProductIdDescriptionKey() {
  return ['api', '/api/catalog-seller-portal/products/{productId}/description', 'PUT'] as const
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
>(
  params: Parameters<(typeof client.api)['catalog-seller-portal']['products']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCatalogSellerPortalProductsProductIdDescriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['put']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.api)['catalog-seller-portal']['products']>['description']['put']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.api['catalog-seller-portal']
          .products(params)
          .description.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCatalogSellerPortalSkusSearchKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/skus/_search', keyArgs] as const
}

export function useGetApiCatalogSellerPortalSkusSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalSkusSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['catalog-seller-portal'].skus._search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSellerPortalSkusSearch<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalSkusSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['_search']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['catalog-seller-portal'].skus._search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSellerPortalSkusIdsKey(
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog-seller-portal/skus/ids', keyArgs] as const
}

export function useGetApiCatalogSellerPortalSkusIds<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalSkusIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['catalog-seller-portal'].skus.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSellerPortalSkusIds<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSellerPortalSkusIdsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api)['catalog-seller-portal']['skus']['ids']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api['catalog-seller-portal'].skus.ids.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
