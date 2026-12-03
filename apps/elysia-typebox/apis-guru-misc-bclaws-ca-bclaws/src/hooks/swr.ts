import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import { client } from '../lib'

export function getContentKey() {
  return ['content'] as const
}

export function getDocumentKey() {
  return ['document'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getGetContentAspectIdKey(params: Parameters<typeof client.content>[0]) {
  return ['content', '/content/{aspectId}', params] as const
}

export function useGetContentAspectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentAspectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.content(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentAspectId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.content>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.content>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.content>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentAspectIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.content>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.content(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetContentAspectIdCivixDocumentIdKey(
  params: Parameters<typeof client.content>[0],
  params2: Parameters<ReturnType<typeof client.content>>[0],
) {
  return ['content', '/content/{aspectId}/{civixDocumentId}', params, params2] as const
}

export function useGetContentAspectIdCivixDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.content>[0],
  params2: Parameters<ReturnType<typeof client.content>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.content>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentAspectIdCivixDocumentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.content(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetContentAspectIdCivixDocumentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.content>[0],
  params2: Parameters<ReturnType<typeof client.content>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.content>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetContentAspectIdCivixDocumentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.content>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.content(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdKey(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetDocumentIdAspectIdCivixIndexIdCivixDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document
          .id(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentIdAspectIdCivixIndexIdCivixDocumentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document
          .id(params)(params2)(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringKey(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0],
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/search/{searchString}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document
          .id(params)(params2)(params3)
          .search(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdSearchSearchStringKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document
          .id(params)(params2)(params3)
          .search(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlKey(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/xml',
    params,
    params2,
    params3,
  ] as const
}

export function useGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXml<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document
          .id(params)(params2)(params3)
          .xml.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXml<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document
          .id(params)(params2)(params3)
          .xml.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringKey(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
  >[0],
) {
  return [
    'document',
    '/document/id/{aspectId}/{civixIndexId}/{civixDocumentId}/xml/search/{searchString}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function useGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document
          .id(params)(params2)(params3)
          .xml.search(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.document.id>[0],
  params2: Parameters<ReturnType<typeof client.document.id>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.document.id>>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDocumentIdAspectIdCivixIndexIdCivixDocumentIdXmlSearchSearchStringKey(
            params,
            params2,
            params3,
            params4,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.document.id>>>['xml']['search']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.document
          .id(params)(params2)(params3)
          .xml.search(params4)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSearchAspectIdFullsearchKey(
  params: Parameters<typeof client.search>[0],
  options: Parameters<ReturnType<typeof client.search>['fullsearch']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['search', '/search/{aspectId}/fullsearch', params, keyArgs] as const
}

export function useGetSearchAspectIdFullsearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search>['fullsearch']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchAspectIdFullsearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search(params).fullsearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSearchAspectIdFullsearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.search>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.search>['fullsearch']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSearchAspectIdFullsearchKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.search>['fullsearch']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.search(params).fullsearch.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
