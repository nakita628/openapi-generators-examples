import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getBuscaautocompleteKey() {
  return ['buscaautocomplete'] as const
}

export function getGetApiCatalogSystemPubFacetsCategoryCategoryIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.facets.category>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pub/facets/category/{categoryId}', params, keyArgs] as const
}

export function useGetApiCatalogSystemPubFacetsCategoryCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.facets.category>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubFacetsCategoryCategoryIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.facets
          .category(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubFacetsCategoryCategoryId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.facets.category>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubFacetsCategoryCategoryIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.category>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.facets
          .category(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubFacetsSearchTermKey(
  params: Parameters<typeof client.api.catalog_system.pub.facets.search>[0],
  options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pub/facets/search/{term}', params, keyArgs] as const
}

export function useGetApiCatalogSystemPubFacetsSearchTerm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.facets.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubFacetsSearchTermKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.facets
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubFacetsSearchTerm<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.facets.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubFacetsSearchTermKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.catalog_system.pub.facets.search>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.facets
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.accessories>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/accessories/{productId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPubProductsCrosssellingAccessoriesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.accessories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.accessories
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.accessories
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .accessories(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsCrosssellingAccessoriesProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.accessories>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.accessories
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.accessories>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingAccessoriesProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.accessories
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .accessories(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.showtogether>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/showtogether/{productId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPubProductsCrosssellingShowtogetherProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.showtogether>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.showtogether
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.showtogether
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .showtogether(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsCrosssellingShowtogetherProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.showtogether>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.showtogether
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.showtogether>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingShowtogetherProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.showtogether
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .showtogether(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsCrosssellingSimilarsProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.similars>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/similars/{productId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPubProductsCrosssellingSimilarsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.similars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingSimilarsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .similars(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsCrosssellingSimilarsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.similars>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingSimilarsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.catalog_system.pub.products.crossselling.similars>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .similars(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.suggestions>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/suggestions/{productId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPubProductsCrosssellingSuggestionsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.suggestions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.suggestions
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.suggestions
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .suggestions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsCrosssellingSuggestionsProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.suggestions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.suggestions
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.suggestions>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingSuggestionsProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.suggestions
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .suggestions(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdKey(
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
  >[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/whoboughtalsobought/{productId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .whoboughtalsobought(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingWhoboughtalsoboughtProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whoboughtalsobought
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .whoboughtalsobought(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdKey(
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
  >[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/whosawalsobought/{productId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .whosawalsobought(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<
    typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
  >[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingWhosawalsoboughtProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whosawalsobought
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .whosawalsobought(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/crossselling/whosawalsosaw/{productId}',
    params,
  ] as const
}

export function useGetApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .whosawalsosaw(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsCrosssellingWhosawalsosawProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.catalog_system.pub.products.crossselling.whosawalsosaw
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products.crossselling
          .whosawalsosaw(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsOffersProductIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
) {
  return ['api', '/api/catalog_system/pub/products/offers/{productId}', params] as const
}

export function useGetApiCatalogSystemPubProductsOffersProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsOffersProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .offers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsOffersProductId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsOffersProductIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .offers(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsOffersProductIdSkuSkuIdKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>[0],
) {
  return [
    'api',
    '/api/catalog_system/pub/products/offers/{productId}/sku/{skuId}',
    params,
    params2,
  ] as const
}

export function useGetApiCatalogSystemPubProductsOffersProductIdSkuSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsOffersProductIdSkuSkuIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .offers(params)
          .sku(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsOffersProductIdSkuSkuId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.offers>[0],
  params2: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsOffersProductIdSkuSkuIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.catalog_system.pub.products.offers>['sku']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .offers(params)
          .sku(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsSearchKey(
  options: Parameters<typeof client.api.catalog_system.pub.products.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/catalog_system/pub/products/search', keyArgs] as const
}

export function useGetApiCatalogSystemPubProductsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pub.products.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pub.products.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.catalog_system.pub.products.search.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsSearchKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.catalog_system.pub.products.search.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.catalog_system.pub.products.search.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsSearchProductTextLinkPKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
) {
  return ['api', '/api/catalog_system/pub/products/search/{product-text-link}/p', params] as const
}

export function useGetApiCatalogSystemPubProductsSearchProductTextLinkP<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsSearchProductTextLinkPKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .search(params)
          .p.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsSearchProductTextLinkP<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsSearchProductTextLinkPKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['p']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .search(params)
          .p.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCatalogSystemPubProductsSearchSearchKey(
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
) {
  return ['api', '/api/catalog_system/pub/products/search/{search}', params] as const
}

export function useGetApiCatalogSystemPubProductsSearchSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsSearchSearchKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCatalogSystemPubProductsSearchSearch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.catalog_system.pub.products.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCatalogSystemPubProductsSearchSearchKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.catalog_system.pub.products.search>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.catalog_system.pub.products
          .search(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetBuscaautocompleteKey(
  options: Parameters<typeof client.buscaautocomplete.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['buscaautocomplete', '/buscaautocomplete', keyArgs] as const
}

export function useGetBuscaautocomplete<
  TError = Exclude<Awaited<ReturnType<typeof client.buscaautocomplete.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.buscaautocomplete.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.buscaautocomplete.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBuscaautocompleteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.buscaautocomplete.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buscaautocomplete.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBuscaautocomplete<
  TError = Exclude<Awaited<ReturnType<typeof client.buscaautocomplete.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.buscaautocomplete.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.buscaautocomplete.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBuscaautocompleteKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.buscaautocomplete.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.buscaautocomplete.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
