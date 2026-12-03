import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCivicinfoKey() {
  return ['civicinfo'] as const
}

export function getCivicinfoV2DivisionsQueryKey(
  options?: Parameters<typeof client.civicinfo.v2.divisions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['civicinfo', '/civicinfo/v2/divisions', keyArgs] as const
}

export function getCivicinfoV2DivisionsQueryOptions(
  options?: Parameters<typeof client.civicinfo.v2.divisions.get>[0],
) {
  return {
    queryKey: getCivicinfoV2DivisionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.civicinfo.v2.divisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCivicinfoV2Divisions<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.divisions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCivicinfoV2DivisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.civicinfo.v2.divisions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCivicinfoV2DivisionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.civicinfo.v2.divisions.get({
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

export function getCivicinfoV2ElectionsQueryKey() {
  return ['civicinfo', '/civicinfo/v2/elections'] as const
}

export function getCivicinfoV2ElectionsQueryOptions(
  options?: Parameters<typeof client.civicinfo.v2.elections.get>[0],
) {
  return {
    queryKey: getCivicinfoV2ElectionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.civicinfo.v2.elections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCivicinfoV2Elections<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.elections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCivicinfoV2ElectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.civicinfo.v2.elections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCivicinfoV2ElectionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.civicinfo.v2.elections.get({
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

export function getCivicinfoV2RepresentativesQueryKey(
  options?: Parameters<typeof client.civicinfo.v2.representatives.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['civicinfo', '/civicinfo/v2/representatives', keyArgs] as const
}

export function getCivicinfoV2RepresentativesQueryOptions(
  options?: Parameters<typeof client.civicinfo.v2.representatives.get>[0],
) {
  return {
    queryKey: getCivicinfoV2RepresentativesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.civicinfo.v2.representatives.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCivicinfoV2Representatives<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.representatives.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCivicinfoV2RepresentativesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.civicinfo.v2.representatives.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCivicinfoV2RepresentativesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.civicinfo.v2.representatives.get({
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

export function getCivicinfoV2RepresentativesOcdIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.civicinfo.v2.representatives>[0]>,
  options?: Parameters<ReturnType<typeof client.civicinfo.v2.representatives>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['civicinfo', '/civicinfo/v2/representatives/{ocdId}', toValue(params), keyArgs] as const
}

export function getCivicinfoV2RepresentativesOcdIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.civicinfo.v2.representatives>[0]>,
  options?: Parameters<ReturnType<typeof client.civicinfo.v2.representatives>['get']>[0],
) {
  return {
    queryKey: computed(() => getCivicinfoV2RepresentativesOcdIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.civicinfo.v2
        .representatives(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCivicinfoV2RepresentativesOcdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.civicinfo.v2.representatives>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.civicinfo.v2.representatives>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCivicinfoV2RepresentativesOcdIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.civicinfo.v2.representatives>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCivicinfoV2RepresentativesOcdIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.civicinfo.v2
          .representatives(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCivicinfoV2VoterinfoQueryKey(
  options: Parameters<typeof client.civicinfo.v2.voterinfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['civicinfo', '/civicinfo/v2/voterinfo', keyArgs] as const
}

export function getCivicinfoV2VoterinfoQueryOptions(
  options: Parameters<typeof client.civicinfo.v2.voterinfo.get>[0],
) {
  return {
    queryKey: getCivicinfoV2VoterinfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.civicinfo.v2.voterinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCivicinfoV2Voterinfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.civicinfo.v2.voterinfo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCivicinfoV2VoterinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.civicinfo.v2.voterinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCivicinfoV2VoterinfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.civicinfo.v2.voterinfo.get({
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
