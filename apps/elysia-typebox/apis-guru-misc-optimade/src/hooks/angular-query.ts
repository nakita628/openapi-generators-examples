import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getInfoKey() {
  return ['info'] as const
}

export function getLinksKey() {
  return ['links'] as const
}

export function getReferencesKey() {
  return ['references'] as const
}

export function getStructuresKey() {
  return ['structures'] as const
}

export function getVersionsKey() {
  return ['versions'] as const
}

export function getInfoQueryKey() {
  return ['info', '/info'] as const
}

export function getInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: Parameters<typeof client.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoQueryKey>
  >({
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInfoQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getInfoEntryQueryKey(params: Parameters<typeof client.info>[0]) {
  return ['info', '/info/{entry}', params] as const
}

export function getInfoEntryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.info>[0],
  options?: Parameters<ReturnType<typeof client.info>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoEntryQueryKey>
  >({
    queryKey: getInfoEntryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .info(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectInfoEntry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.info>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInfoEntryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInfoEntryQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getLinksQueryKey(options?: Parameters<typeof client.links.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['links', '/links', keyArgs] as const
}

export function getLinksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.links.get>>['error'], null>,
>(options?: Parameters<typeof client.links.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLinksQueryKey>
  >({
    queryKey: getLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.links.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectLinks<
  TData = Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.links.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.links.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getLinksQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReferencesQueryKey(options?: Parameters<typeof client.references.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references', keyArgs] as const
}

export function getReferencesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.references.get>>['error'], null>,
>(options?: Parameters<typeof client.references.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesQueryKey>
  >({
    queryKey: getReferencesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.references.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectReferences<
  TData = Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.references.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReferencesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.references.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReferencesQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getReferencesEntryIdQueryKey(
  params: Parameters<typeof client.references>[0],
  options?: Parameters<ReturnType<typeof client.references>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/{entry_id}', params, keyArgs] as const
}

export function getReferencesEntryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.references>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.references>[0],
  options?: Parameters<ReturnType<typeof client.references>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReferencesEntryIdQueryKey>
  >({
    queryKey: getReferencesEntryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .references(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectReferencesEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.references>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.references>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReferencesEntryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.references>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReferencesEntryIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getStructuresQueryKey(options?: Parameters<typeof client.structures.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['structures', '/structures', keyArgs] as const
}

export function getStructuresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.structures.get>>['error'], null>,
>(options?: Parameters<typeof client.structures.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStructuresQueryKey>
  >({
    queryKey: getStructuresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.structures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectStructures<
  TData = Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.structures.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStructuresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.structures.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStructuresQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getStructuresEntryIdQueryKey(
  params: Parameters<typeof client.structures>[0],
  options?: Parameters<ReturnType<typeof client.structures>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['structures', '/structures/{entry_id}', params, keyArgs] as const
}

export function getStructuresEntryIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.structures>[0],
  options?: Parameters<ReturnType<typeof client.structures>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStructuresEntryIdQueryKey>
  >({
    queryKey: getStructuresEntryIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .structures(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectStructuresEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.structures>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStructuresEntryIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.structures>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getStructuresEntryIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getVersionsQueryKey() {
  return ['versions', '/versions'] as const
}

export function getVersionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(options?: Parameters<typeof client.versions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVersionsQueryKey>
  >({
    queryKey: getVersionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectVersions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.versions.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getVersionsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
