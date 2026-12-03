import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getVKey() {
  return ['_v'] as const
}

export function getGetVCmsApiBuilderIdIndexKey(params: Parameters<typeof client._v.cms.api>[0]) {
  return ['_v', '/_v/cms/api/{builderId}/', params] as const
}

export function useGetVCmsApiBuilderIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>['error'], null>,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client._v.cms.api>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCmsApiBuilderIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v.cms.api(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVCmsApiBuilderIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>['error'], null>,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client._v.cms.api>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCmsApiBuilderIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client._v.cms.api>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v.cms.api(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVCmsApiBuilderIdContentTypeKey(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['_v', '/_v/cms/api/{builderId}/{content-type}', params, params2, keyArgs] as const
}

export function useGetVCmsApiBuilderIdContentType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCmsApiBuilderIdContentTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v.cms.api(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVCmsApiBuilderIdContentType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCmsApiBuilderIdContentTypeKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v.cms.api(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetVCmsApiBuilderIdContentTypeDocumentIdIndexKey(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '_v',
    '/_v/cms/api/{builderId}/{content-type}/{document-id}/',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetVCmsApiBuilderIdContentTypeDocumentIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCmsApiBuilderIdContentTypeDocumentIdIndexKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v.cms.api(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVCmsApiBuilderIdContentTypeDocumentIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client._v.cms.api>[0],
  params2: Parameters<ReturnType<typeof client._v.cms.api>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client._v.cms.api>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVCmsApiBuilderIdContentTypeDocumentIdIndexKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client._v.cms.api>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client._v.cms.api(params)(params2)(params3).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
