import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getInfoQueryOptions(options?: Parameters<typeof client.info.get>[0]) {
  return {
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          ReturnType<typeof getInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.info.get({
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

export function getInfoEntryQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.info>[0]>) {
  return ['info', '/info/{entry}', toValue(params)] as const
}

export function getInfoEntryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.info>[0]>,
  options?: Parameters<ReturnType<typeof client.info>['get']>[0],
) {
  return {
    queryKey: computed(() => getInfoEntryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .info(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useInfoEntry<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.info>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.info>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.info>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInfoEntryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.info>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getInfoEntryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .info(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getLinksQueryKey(options?: Parameters<typeof client.links.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['links', '/links', keyArgs] as const
}

export function getLinksQueryOptions(options?: Parameters<typeof client.links.get>[0]) {
  return {
    queryKey: getLinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.links.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useLinks<
  TData = Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.links.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.links.get>>, { error: null }>['data'],
          ReturnType<typeof getLinksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.links.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getLinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.links.get({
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

export function getReferencesQueryKey(options?: Parameters<typeof client.references.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references', keyArgs] as const
}

export function getReferencesQueryOptions(options?: Parameters<typeof client.references.get>[0]) {
  return {
    queryKey: getReferencesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.references.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReferences<
  TData = Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.references.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.references.get>>, { error: null }>['data'],
          ReturnType<typeof getReferencesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.references.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReferencesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.references.get({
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

export function getReferencesEntryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.references>[0]>,
  options?: Parameters<ReturnType<typeof client.references>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['references', '/references/{entry_id}', toValue(params), keyArgs] as const
}

export function getReferencesEntryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.references>[0]>,
  options?: Parameters<ReturnType<typeof client.references>['get']>[0],
) {
  return {
    queryKey: computed(() => getReferencesEntryIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .references(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useReferencesEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.references>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.references>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.references>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReferencesEntryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.references>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReferencesEntryIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .references(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getStructuresQueryKey(options?: Parameters<typeof client.structures.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['structures', '/structures', keyArgs] as const
}

export function getStructuresQueryOptions(options?: Parameters<typeof client.structures.get>[0]) {
  return {
    queryKey: getStructuresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.structures.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStructures<
  TData = Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.structures.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.structures.get>>, { error: null }>['data'],
          ReturnType<typeof getStructuresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.structures.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStructuresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.structures.get({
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

export function getStructuresEntryIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.structures>[0]>,
  options?: Parameters<ReturnType<typeof client.structures>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['structures', '/structures/{entry_id}', toValue(params), keyArgs] as const
}

export function getStructuresEntryIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.structures>[0]>,
  options?: Parameters<ReturnType<typeof client.structures>['get']>[0],
) {
  return {
    queryKey: computed(() => getStructuresEntryIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .structures(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useStructuresEntryId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.structures>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.structures>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStructuresEntryIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.structures>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getStructuresEntryIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .structures(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getVersionsQueryKey() {
  return ['versions', '/versions'] as const
}

export function getVersionsQueryOptions(options?: Parameters<typeof client.versions.get>[0]) {
  return {
    queryKey: getVersionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.versions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useVersions<
  TData = Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.versions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.versions.get>>, { error: null }>['data'],
          ReturnType<typeof getVersionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.versions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getVersionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.versions.get({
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
