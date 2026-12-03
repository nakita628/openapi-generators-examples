import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV2MetaIndexQueryKey() {
  return ['api', '/api/v2/meta/'] as const
}

export function getApiV2MetaIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.meta.get>[0],
) {
  return {
    queryKey: getApiV2MetaIndexQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.meta.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MetaIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.meta.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.meta.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.meta.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.meta.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2MetaIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.meta.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MetaIndexQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.meta.get({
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

export function getApiV2AbilityIndexQueryKey(
  options?: Parameters<typeof client.api.v2.ability.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/ability/', keyArgs] as const
}

export function getApiV2AbilityIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.ability.get>[0],
) {
  return {
    queryKey: getApiV2AbilityIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.ability.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AbilityIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.ability.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.ability.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.ability.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.ability.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2AbilityIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.ability.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2AbilityIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.ability.get({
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

export function getApiV2AbilityIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ability>[0]>,
) {
  return ['api', '/api/v2/ability/{id}/', toValue(params)] as const
}

export function getApiV2AbilityIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ability>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.ability>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2AbilityIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .ability(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2AbilityIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.ability>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.ability>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2AbilityIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.ability>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2AbilityIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .ability(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2BerryIndexQueryKey(
  options?: Parameters<typeof client.api.v2.berry.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/berry/', keyArgs] as const
}

export function getApiV2BerryIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.berry.get>[0],
) {
  return {
    queryKey: getApiV2BerryIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.berry.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2BerryIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.berry.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.berry.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.berry.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.berry.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2BerryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.berry.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2BerryIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.berry.get({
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

export function getApiV2BerryIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.berry>[0]>,
) {
  return ['api', '/api/v2/berry/{id}/', toValue(params)] as const
}

export function getApiV2BerryIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.berry>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.berry>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2BerryIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .berry(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2BerryIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.berry>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.berry>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BerryIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.berry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2BerryIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .berry(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2BerryFirmnessIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['berry-firmness']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/berry-firmness/', keyArgs] as const
}

export function getApiV2BerryFirmnessIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['berry-firmness']['get']>[0],
) {
  return {
    queryKey: getApiV2BerryFirmnessIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['berry-firmness'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2BerryFirmnessIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['berry-firmness']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BerryFirmnessIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['berry-firmness']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2BerryFirmnessIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['berry-firmness'].get({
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

export function getApiV2BerryFirmnessIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['berry-firmness']>[0]>,
) {
  return ['api', '/api/v2/berry-firmness/{id}/', toValue(params)] as const
}

export function getApiV2BerryFirmnessIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['berry-firmness']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2BerryFirmnessIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['berry-firmness'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2BerryFirmnessIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['berry-firmness']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BerryFirmnessIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['berry-firmness']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2BerryFirmnessIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['berry-firmness'](toValue(params)).get({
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

export function getApiV2BerryFlavorIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['berry-flavor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/berry-flavor/', keyArgs] as const
}

export function getApiV2BerryFlavorIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['berry-flavor']['get']>[0],
) {
  return {
    queryKey: getApiV2BerryFlavorIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['berry-flavor'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2BerryFlavorIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['berry-flavor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BerryFlavorIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['berry-flavor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2BerryFlavorIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['berry-flavor'].get({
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

export function getApiV2BerryFlavorIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['berry-flavor']>[0]>,
) {
  return ['api', '/api/v2/berry-flavor/{id}/', toValue(params)] as const
}

export function getApiV2BerryFlavorIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['berry-flavor']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2BerryFlavorIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['berry-flavor'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2BerryFlavorIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['berry-flavor']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2BerryFlavorIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['berry-flavor']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2BerryFlavorIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['berry-flavor'](toValue(params)).get({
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

export function getApiV2CharacteristicIndexQueryKey(
  options?: Parameters<typeof client.api.v2.characteristic.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/characteristic/', keyArgs] as const
}

export function getApiV2CharacteristicIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.characteristic.get>[0],
) {
  return {
    queryKey: getApiV2CharacteristicIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.characteristic.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2CharacteristicIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.characteristic.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.characteristic.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.characteristic.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.characteristic.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2CharacteristicIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.characteristic.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2CharacteristicIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.characteristic.get({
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

export function getApiV2CharacteristicIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.characteristic>[0]>,
) {
  return ['api', '/api/v2/characteristic/{id}/', toValue(params)] as const
}

export function getApiV2CharacteristicIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.characteristic>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.characteristic>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2CharacteristicIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .characteristic(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2CharacteristicIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.characteristic>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.characteristic>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2CharacteristicIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.characteristic>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2CharacteristicIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .characteristic(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2ContestTypeIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['contest-type']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/contest-type/', keyArgs] as const
}

export function getApiV2ContestTypeIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['contest-type']['get']>[0],
) {
  return {
    queryKey: getApiV2ContestTypeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['contest-type'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContestTypeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['contest-type']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContestTypeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['contest-type']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ContestTypeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['contest-type'].get({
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

export function getApiV2ContestTypeIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['contest-type']>[0]>,
) {
  return ['api', '/api/v2/contest-type/{id}/', toValue(params)] as const
}

export function getApiV2ContestTypeIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['contest-type']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['contest-type']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ContestTypeIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['contest-type'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContestTypeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['contest-type']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-type']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContestTypeIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['contest-type']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ContestTypeIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['contest-type'](toValue(params)).get({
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

export function getApiV2ContestEffectIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['contest-effect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/contest-effect/', keyArgs] as const
}

export function getApiV2ContestEffectIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['contest-effect']['get']>[0],
) {
  return {
    queryKey: getApiV2ContestEffectIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['contest-effect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContestEffectIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['contest-effect']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContestEffectIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['contest-effect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ContestEffectIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['contest-effect'].get({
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

export function getApiV2ContestEffectIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['contest-effect']>[0]>,
) {
  return ['api', '/api/v2/contest-effect/{id}/', toValue(params)] as const
}

export function getApiV2ContestEffectIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['contest-effect']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ContestEffectIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['contest-effect'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ContestEffectIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['contest-effect']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ContestEffectIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['contest-effect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ContestEffectIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['contest-effect'](toValue(params)).get({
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

export function getApiV2EggGroupIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['egg-group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/egg-group/', keyArgs] as const
}

export function getApiV2EggGroupIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['egg-group']['get']>[0],
) {
  return {
    queryKey: getApiV2EggGroupIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['egg-group'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EggGroupIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['egg-group']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EggGroupIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['egg-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2EggGroupIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['egg-group'].get({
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

export function getApiV2EggGroupIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['egg-group']>[0]>,
) {
  return ['api', '/api/v2/egg-group/{id}/', toValue(params)] as const
}

export function getApiV2EggGroupIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['egg-group']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['egg-group']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2EggGroupIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['egg-group'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EggGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['egg-group']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['egg-group']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EggGroupIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['egg-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2EggGroupIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['egg-group'](toValue(params)).get({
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

export function getApiV2EncounterMethodIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['encounter-method']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/encounter-method/', keyArgs] as const
}

export function getApiV2EncounterMethodIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['encounter-method']['get']>[0],
) {
  return {
    queryKey: getApiV2EncounterMethodIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['encounter-method'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EncounterMethodIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['encounter-method']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EncounterMethodIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['encounter-method']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2EncounterMethodIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['encounter-method'].get({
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

export function getApiV2EncounterMethodIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['encounter-method']>[0]>,
) {
  return ['api', '/api/v2/encounter-method/{id}/', toValue(params)] as const
}

export function getApiV2EncounterMethodIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['encounter-method']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2EncounterMethodIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['encounter-method'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EncounterMethodIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['encounter-method']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EncounterMethodIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-method']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2EncounterMethodIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['encounter-method'](toValue(params)).get({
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

export function getApiV2EncounterConditionIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['encounter-condition']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/encounter-condition/', keyArgs] as const
}

export function getApiV2EncounterConditionIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['encounter-condition']['get']>[0],
) {
  return {
    queryKey: getApiV2EncounterConditionIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['encounter-condition'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EncounterConditionIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['encounter-condition']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EncounterConditionIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['encounter-condition']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2EncounterConditionIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['encounter-condition'].get({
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

export function getApiV2EncounterConditionIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['encounter-condition']>[0]>,
) {
  return ['api', '/api/v2/encounter-condition/{id}/', toValue(params)] as const
}

export function getApiV2EncounterConditionIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['encounter-condition']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2EncounterConditionIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['encounter-condition'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EncounterConditionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['encounter-condition']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EncounterConditionIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2EncounterConditionIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['encounter-condition'](toValue(params)).get({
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

export function getApiV2EncounterConditionValueIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['encounter-condition-value']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/encounter-condition-value/', keyArgs] as const
}

export function getApiV2EncounterConditionValueIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['encounter-condition-value']['get']>[0],
) {
  return {
    queryKey: getApiV2EncounterConditionValueIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['encounter-condition-value'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EncounterConditionValueIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['encounter-condition-value']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EncounterConditionValueIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['encounter-condition-value']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2EncounterConditionValueIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['encounter-condition-value'].get({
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

export function getApiV2EncounterConditionValueIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['encounter-condition-value']>[0]>,
) {
  return ['api', '/api/v2/encounter-condition-value/{id}/', toValue(params)] as const
}

export function getApiV2EncounterConditionValueIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['encounter-condition-value']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2EncounterConditionValueIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['encounter-condition-value'](toValue(params)).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EncounterConditionValueIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['encounter-condition-value']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EncounterConditionValueIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['encounter-condition-value']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2EncounterConditionValueIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['encounter-condition-value'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2EvolutionChainIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['evolution-chain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/evolution-chain/', keyArgs] as const
}

export function getApiV2EvolutionChainIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['evolution-chain']['get']>[0],
) {
  return {
    queryKey: getApiV2EvolutionChainIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['evolution-chain'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EvolutionChainIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['evolution-chain']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EvolutionChainIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['evolution-chain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2EvolutionChainIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['evolution-chain'].get({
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

export function getApiV2EvolutionChainIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['evolution-chain']>[0]>,
) {
  return ['api', '/api/v2/evolution-chain/{id}/', toValue(params)] as const
}

export function getApiV2EvolutionChainIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['evolution-chain']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2EvolutionChainIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['evolution-chain'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EvolutionChainIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['evolution-chain']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EvolutionChainIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-chain']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2EvolutionChainIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['evolution-chain'](toValue(params)).get({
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

export function getApiV2EvolutionTriggerIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['evolution-trigger']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/evolution-trigger/', keyArgs] as const
}

export function getApiV2EvolutionTriggerIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['evolution-trigger']['get']>[0],
) {
  return {
    queryKey: getApiV2EvolutionTriggerIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['evolution-trigger'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EvolutionTriggerIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['evolution-trigger']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EvolutionTriggerIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['evolution-trigger']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2EvolutionTriggerIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['evolution-trigger'].get({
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

export function getApiV2EvolutionTriggerIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['evolution-trigger']>[0]>,
) {
  return ['api', '/api/v2/evolution-trigger/{id}/', toValue(params)] as const
}

export function getApiV2EvolutionTriggerIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['evolution-trigger']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2EvolutionTriggerIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['evolution-trigger'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EvolutionTriggerIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['evolution-trigger']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EvolutionTriggerIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-trigger']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2EvolutionTriggerIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['evolution-trigger'](toValue(params)).get({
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

export function getApiV2EvolutionVariableIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['evolution-variable']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/evolution-variable/', keyArgs] as const
}

export function getApiV2EvolutionVariableIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['evolution-variable']['get']>[0],
) {
  return {
    queryKey: getApiV2EvolutionVariableIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['evolution-variable'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EvolutionVariableIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['evolution-variable']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EvolutionVariableIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['evolution-variable']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2EvolutionVariableIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['evolution-variable'].get({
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

export function getApiV2EvolutionVariableIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['evolution-variable']>[0]>,
) {
  return ['api', '/api/v2/evolution-variable/{id}/', toValue(params)] as const
}

export function getApiV2EvolutionVariableIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['evolution-variable']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2EvolutionVariableIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['evolution-variable'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2EvolutionVariableIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['evolution-variable']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2EvolutionVariableIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['evolution-variable']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2EvolutionVariableIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['evolution-variable'](toValue(params)).get({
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

export function getApiV2GenerationIndexQueryKey(
  options?: Parameters<typeof client.api.v2.generation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/generation/', keyArgs] as const
}

export function getApiV2GenerationIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.generation.get>[0],
) {
  return {
    queryKey: getApiV2GenerationIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.generation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GenerationIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v2.generation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.generation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v2.generation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.v2.generation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GenerationIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.generation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2GenerationIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.generation.get({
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

export function getApiV2GenerationIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.generation>[0]>,
) {
  return ['api', '/api/v2/generation/{id}/', toValue(params)] as const
}

export function getApiV2GenerationIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.generation>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.generation>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2GenerationIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .generation(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GenerationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.generation>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.generation>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GenerationIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.generation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2GenerationIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .generation(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2GenderIndexQueryKey(
  options?: Parameters<typeof client.api.v2.gender.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/gender/', keyArgs] as const
}

export function getApiV2GenderIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.gender.get>[0],
) {
  return {
    queryKey: getApiV2GenderIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.gender.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GenderIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.gender.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.gender.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.gender.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.gender.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2GenderIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.gender.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2GenderIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.gender.get({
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

export function getApiV2GenderIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.gender>[0]>,
) {
  return ['api', '/api/v2/gender/{id}/', toValue(params)] as const
}

export function getApiV2GenderIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.gender>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.gender>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2GenderIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .gender(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GenderIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.gender>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.gender>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GenderIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.gender>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2GenderIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .gender(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2GrowthRateIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['growth-rate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/growth-rate/', keyArgs] as const
}

export function getApiV2GrowthRateIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['growth-rate']['get']>[0],
) {
  return {
    queryKey: getApiV2GrowthRateIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['growth-rate'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GrowthRateIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['growth-rate']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GrowthRateIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['growth-rate']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2GrowthRateIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['growth-rate'].get({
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

export function getApiV2GrowthRateIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['growth-rate']>[0]>,
) {
  return ['api', '/api/v2/growth-rate/{id}/', toValue(params)] as const
}

export function getApiV2GrowthRateIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['growth-rate']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2GrowthRateIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['growth-rate'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2GrowthRateIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['growth-rate']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2GrowthRateIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['growth-rate']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2GrowthRateIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['growth-rate'](toValue(params)).get({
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

export function getApiV2ItemIndexQueryKey(options?: Parameters<typeof client.api.v2.item.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item/', keyArgs] as const
}

export function getApiV2ItemIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.item.get>[0],
) {
  return {
    queryKey: getApiV2ItemIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.item.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.item.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.item.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.item.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.item.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2ItemIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.item.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ItemIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.item.get({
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

export function getApiV2ItemIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.item>[0]>,
) {
  return ['api', '/api/v2/item/{id}/', toValue(params)] as const
}

export function getApiV2ItemIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.item>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.item>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ItemIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .item(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.item>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.item>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ItemIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.item>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ItemIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .item(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2ItemCategoryIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['item-category']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item-category/', keyArgs] as const
}

export function getApiV2ItemCategoryIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['item-category']['get']>[0],
) {
  return {
    queryKey: getApiV2ItemCategoryIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['item-category'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['item-category']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ItemCategoryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ItemCategoryIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['item-category'].get({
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

export function getApiV2ItemCategoryIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-category']>[0]>,
) {
  return ['api', '/api/v2/item-category/{id}/', toValue(params)] as const
}

export function getApiV2ItemCategoryIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-category']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['item-category']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ItemCategoryIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['item-category'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemCategoryIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-category']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-category']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ItemCategoryIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-category']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ItemCategoryIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['item-category'](toValue(params)).get({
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

export function getApiV2ItemAttributeIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['item-attribute']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item-attribute/', keyArgs] as const
}

export function getApiV2ItemAttributeIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['item-attribute']['get']>[0],
) {
  return {
    queryKey: getApiV2ItemAttributeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['item-attribute'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemAttributeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['item-attribute']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ItemAttributeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-attribute']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ItemAttributeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['item-attribute'].get({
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

export function getApiV2ItemAttributeIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-attribute']>[0]>,
) {
  return ['api', '/api/v2/item-attribute/{id}/', toValue(params)] as const
}

export function getApiV2ItemAttributeIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-attribute']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ItemAttributeIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['item-attribute'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemAttributeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-attribute']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ItemAttributeIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-attribute']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ItemAttributeIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['item-attribute'](toValue(params)).get({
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

export function getApiV2ItemFlingEffectIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['item-fling-effect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item-fling-effect/', keyArgs] as const
}

export function getApiV2ItemFlingEffectIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['item-fling-effect']['get']>[0],
) {
  return {
    queryKey: getApiV2ItemFlingEffectIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['item-fling-effect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemFlingEffectIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['item-fling-effect']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ItemFlingEffectIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-fling-effect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ItemFlingEffectIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['item-fling-effect'].get({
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

export function getApiV2ItemFlingEffectIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-fling-effect']>[0]>,
) {
  return ['api', '/api/v2/item-fling-effect/{id}/', toValue(params)] as const
}

export function getApiV2ItemFlingEffectIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-fling-effect']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ItemFlingEffectIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['item-fling-effect'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemFlingEffectIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-fling-effect']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ItemFlingEffectIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-fling-effect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ItemFlingEffectIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['item-fling-effect'](toValue(params)).get({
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

export function getApiV2ItemPocketIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['item-pocket']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/item-pocket/', keyArgs] as const
}

export function getApiV2ItemPocketIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['item-pocket']['get']>[0],
) {
  return {
    queryKey: getApiV2ItemPocketIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['item-pocket'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemPocketIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['item-pocket']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ItemPocketIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['item-pocket']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2ItemPocketIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['item-pocket'].get({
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

export function getApiV2ItemPocketIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-pocket']>[0]>,
) {
  return ['api', '/api/v2/item-pocket/{id}/', toValue(params)] as const
}

export function getApiV2ItemPocketIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-pocket']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2ItemPocketIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['item-pocket'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2ItemPocketIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['item-pocket']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2ItemPocketIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['item-pocket']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2ItemPocketIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['item-pocket'](toValue(params)).get({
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

export function getApiV2CurrencyIndexQueryKey(
  options?: Parameters<typeof client.api.v2.currency.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/currency/', keyArgs] as const
}

export function getApiV2CurrencyIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.currency.get>[0],
) {
  return {
    queryKey: getApiV2CurrencyIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.currency.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2CurrencyIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.currency.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.currency.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.currency.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.currency.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2CurrencyIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.currency.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2CurrencyIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.currency.get({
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

export function getApiV2CurrencyIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.currency>[0]>,
) {
  return ['api', '/api/v2/currency/{id}/', toValue(params)] as const
}

export function getApiV2CurrencyIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.currency>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.currency>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2CurrencyIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .currency(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2CurrencyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.currency>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.currency>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2CurrencyIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.currency>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2CurrencyIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .currency(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2LanguageIndexQueryKey(
  options?: Parameters<typeof client.api.v2.language.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/language/', keyArgs] as const
}

export function getApiV2LanguageIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.language.get>[0],
) {
  return {
    queryKey: getApiV2LanguageIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.language.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2LanguageIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.language.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.language.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.language.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.language.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2LanguageIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.language.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2LanguageIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.language.get({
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

export function getApiV2LanguageIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.language>[0]>,
) {
  return ['api', '/api/v2/language/{id}/', toValue(params)] as const
}

export function getApiV2LanguageIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.language>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.language>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2LanguageIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .language(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2LanguageIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.language>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.language>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2LanguageIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.language>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2LanguageIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .language(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2LocationIndexQueryKey(
  options?: Parameters<typeof client.api.v2.location.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/location/', keyArgs] as const
}

export function getApiV2LocationIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.location.get>[0],
) {
  return {
    queryKey: getApiV2LocationIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.location.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2LocationIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.location.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.location.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.location.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.location.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2LocationIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.location.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2LocationIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.location.get({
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

export function getApiV2LocationIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.location>[0]>,
) {
  return ['api', '/api/v2/location/{id}/', toValue(params)] as const
}

export function getApiV2LocationIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.location>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.location>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2LocationIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .location(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2LocationIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.location>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.location>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2LocationIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.location>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2LocationIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .location(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2LocationAreaIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['location-area']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/location-area/', keyArgs] as const
}

export function getApiV2LocationAreaIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['location-area']['get']>[0],
) {
  return {
    queryKey: getApiV2LocationAreaIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['location-area'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2LocationAreaIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['location-area']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2LocationAreaIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['location-area']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2LocationAreaIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['location-area'].get({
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

export function getApiV2LocationAreaIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['location-area']>[0]>,
) {
  return ['api', '/api/v2/location-area/{id}/', toValue(params)] as const
}

export function getApiV2LocationAreaIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['location-area']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['location-area']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2LocationAreaIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['location-area'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2LocationAreaIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['location-area']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['location-area']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2LocationAreaIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['location-area']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2LocationAreaIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['location-area'](toValue(params)).get({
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

export function getApiV2MachineIndexQueryKey(
  options?: Parameters<typeof client.api.v2.machine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/machine/', keyArgs] as const
}

export function getApiV2MachineIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.machine.get>[0],
) {
  return {
    queryKey: getApiV2MachineIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.machine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MachineIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.machine.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.machine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.machine.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.machine.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2MachineIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.machine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MachineIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.machine.get({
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

export function getApiV2MachineIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.machine>[0]>,
) {
  return ['api', '/api/v2/machine/{id}/', toValue(params)] as const
}

export function getApiV2MachineIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.machine>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.machine>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2MachineIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .machine(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MachineIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.machine>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.machine>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MachineIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.machine>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2MachineIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .machine(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2MoveIndexQueryKey(options?: Parameters<typeof client.api.v2.move.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move/', keyArgs] as const
}

export function getApiV2MoveIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.move.get>[0],
) {
  return {
    queryKey: getApiV2MoveIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.move.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.move.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.move.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.move.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.move.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2MoveIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.move.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MoveIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.move.get({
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

export function getApiV2MoveIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.move>[0]>,
) {
  return ['api', '/api/v2/move/{id}/', toValue(params)] as const
}

export function getApiV2MoveIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.move>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.move>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2MoveIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .move(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.move>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.move>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.move>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2MoveIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .move(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2MoveAilmentIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-ailment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-ailment/', keyArgs] as const
}

export function getApiV2MoveAilmentIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['move-ailment']['get']>[0],
) {
  return {
    queryKey: getApiV2MoveAilmentIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-ailment'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveAilmentIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-ailment']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveAilmentIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-ailment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MoveAilmentIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-ailment'].get({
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

export function getApiV2MoveAilmentIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-ailment']>[0]>,
) {
  return ['api', '/api/v2/move-ailment/{id}/', toValue(params)] as const
}

export function getApiV2MoveAilmentIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-ailment']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2MoveAilmentIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-ailment'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveAilmentIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-ailment']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveAilmentIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-ailment']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2MoveAilmentIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-ailment'](toValue(params)).get({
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

export function getApiV2MoveBattleStyleIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-battle-style']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-battle-style/', keyArgs] as const
}

export function getApiV2MoveBattleStyleIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['move-battle-style']['get']>[0],
) {
  return {
    queryKey: getApiV2MoveBattleStyleIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-battle-style'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveBattleStyleIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-battle-style']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveBattleStyleIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-battle-style']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MoveBattleStyleIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-battle-style'].get({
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

export function getApiV2MoveBattleStyleIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-battle-style']>[0]>,
) {
  return ['api', '/api/v2/move-battle-style/{id}/', toValue(params)] as const
}

export function getApiV2MoveBattleStyleIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-battle-style']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2MoveBattleStyleIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-battle-style'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveBattleStyleIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-battle-style']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveBattleStyleIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-battle-style']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2MoveBattleStyleIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-battle-style'](toValue(params)).get({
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

export function getApiV2MoveCategoryIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-category']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-category/', keyArgs] as const
}

export function getApiV2MoveCategoryIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['move-category']['get']>[0],
) {
  return {
    queryKey: getApiV2MoveCategoryIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-category'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveCategoryIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-category']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveCategoryIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-category']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MoveCategoryIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-category'].get({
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

export function getApiV2MoveCategoryIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-category']>[0]>,
) {
  return ['api', '/api/v2/move-category/{id}/', toValue(params)] as const
}

export function getApiV2MoveCategoryIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-category']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-category']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2MoveCategoryIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-category'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveCategoryIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-category']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-category']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveCategoryIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-category']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2MoveCategoryIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-category'](toValue(params)).get({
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

export function getApiV2MoveDamageClassIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-damage-class']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-damage-class/', keyArgs] as const
}

export function getApiV2MoveDamageClassIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['move-damage-class']['get']>[0],
) {
  return {
    queryKey: getApiV2MoveDamageClassIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-damage-class'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveDamageClassIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-damage-class']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveDamageClassIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-damage-class']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MoveDamageClassIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-damage-class'].get({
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

export function getApiV2MoveDamageClassIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-damage-class']>[0]>,
) {
  return ['api', '/api/v2/move-damage-class/{id}/', toValue(params)] as const
}

export function getApiV2MoveDamageClassIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-damage-class']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2MoveDamageClassIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-damage-class'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveDamageClassIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-damage-class']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveDamageClassIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-damage-class']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2MoveDamageClassIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-damage-class'](toValue(params)).get({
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

export function getApiV2MoveLearnMethodIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-learn-method']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-learn-method/', keyArgs] as const
}

export function getApiV2MoveLearnMethodIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['move-learn-method']['get']>[0],
) {
  return {
    queryKey: getApiV2MoveLearnMethodIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-learn-method'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveLearnMethodIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-learn-method']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveLearnMethodIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-learn-method']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MoveLearnMethodIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-learn-method'].get({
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

export function getApiV2MoveLearnMethodIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-learn-method']>[0]>,
) {
  return ['api', '/api/v2/move-learn-method/{id}/', toValue(params)] as const
}

export function getApiV2MoveLearnMethodIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-learn-method']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2MoveLearnMethodIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-learn-method'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveLearnMethodIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-learn-method']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveLearnMethodIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-learn-method']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2MoveLearnMethodIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-learn-method'](toValue(params)).get({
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

export function getApiV2MoveTargetIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['move-target']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/move-target/', keyArgs] as const
}

export function getApiV2MoveTargetIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['move-target']['get']>[0],
) {
  return {
    queryKey: getApiV2MoveTargetIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-target'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveTargetIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['move-target']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveTargetIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['move-target']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2MoveTargetIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-target'].get({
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

export function getApiV2MoveTargetIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-target']>[0]>,
) {
  return ['api', '/api/v2/move-target/{id}/', toValue(params)] as const
}

export function getApiV2MoveTargetIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-target']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['move-target']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2MoveTargetIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['move-target'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2MoveTargetIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['move-target']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['move-target']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2MoveTargetIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['move-target']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2MoveTargetIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['move-target'](toValue(params)).get({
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

export function getApiV2NatureIndexQueryKey(
  options?: Parameters<typeof client.api.v2.nature.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/nature/', keyArgs] as const
}

export function getApiV2NatureIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.nature.get>[0],
) {
  return {
    queryKey: getApiV2NatureIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.nature.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2NatureIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.nature.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.nature.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.nature.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.nature.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2NatureIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.nature.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2NatureIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.nature.get({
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

export function getApiV2NatureIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.nature>[0]>,
) {
  return ['api', '/api/v2/nature/{id}/', toValue(params)] as const
}

export function getApiV2NatureIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.nature>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.nature>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2NatureIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .nature(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2NatureIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.nature>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.nature>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2NatureIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.nature>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2NatureIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .nature(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2PalParkAreaIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pal-park-area']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pal-park-area/', keyArgs] as const
}

export function getApiV2PalParkAreaIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['pal-park-area']['get']>[0],
) {
  return {
    queryKey: getApiV2PalParkAreaIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pal-park-area'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PalParkAreaIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pal-park-area']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PalParkAreaIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pal-park-area']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PalParkAreaIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pal-park-area'].get({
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

export function getApiV2PalParkAreaIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pal-park-area']>[0]>,
) {
  return ['api', '/api/v2/pal-park-area/{id}/', toValue(params)] as const
}

export function getApiV2PalParkAreaIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pal-park-area']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PalParkAreaIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pal-park-area'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PalParkAreaIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pal-park-area']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PalParkAreaIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pal-park-area']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PalParkAreaIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pal-park-area'](toValue(params)).get({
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

export function getApiV2PokedexIndexQueryKey(
  options?: Parameters<typeof client.api.v2.pokedex.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokedex/', keyArgs] as const
}

export function getApiV2PokedexIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.pokedex.get>[0],
) {
  return {
    queryKey: getApiV2PokedexIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.pokedex.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokedexIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.pokedex.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2PokedexIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.pokedex.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PokedexIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.pokedex.get({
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

export function getApiV2PokedexIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.pokedex>[0]>,
) {
  return ['api', '/api/v2/pokedex/{id}/', toValue(params)] as const
}

export function getApiV2PokedexIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.pokedex>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.pokedex>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PokedexIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .pokedex(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokedexIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.pokedex>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.pokedex>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokedexIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pokedex>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PokedexIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .pokedex(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2PokemonIndexQueryKey(
  options?: Parameters<typeof client.api.v2.pokemon.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon/', keyArgs] as const
}

export function getApiV2PokemonIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.pokemon.get>[0],
) {
  return {
    queryKey: getApiV2PokemonIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.pokemon.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.pokemon.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2PokemonIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.pokemon.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PokemonIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.pokemon.get({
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

export function getApiV2PokemonIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.pokemon>[0]>,
) {
  return ['api', '/api/v2/pokemon/{id}/', toValue(params)] as const
}

export function getApiV2PokemonIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.pokemon>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PokemonIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .pokemon(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.pokemon>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PokemonIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .pokemon(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2PokemonColorIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-color']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-color/', keyArgs] as const
}

export function getApiV2PokemonColorIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['pokemon-color']['get']>[0],
) {
  return {
    queryKey: getApiV2PokemonColorIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-color'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonColorIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-color']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonColorIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-color']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PokemonColorIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-color'].get({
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

export function getApiV2PokemonColorIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-color']>[0]>,
) {
  return ['api', '/api/v2/pokemon-color/{id}/', toValue(params)] as const
}

export function getApiV2PokemonColorIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-color']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PokemonColorIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-color'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonColorIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-color']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonColorIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-color']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PokemonColorIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-color'](toValue(params)).get({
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

export function getApiV2PokemonFormIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-form']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-form/', keyArgs] as const
}

export function getApiV2PokemonFormIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['pokemon-form']['get']>[0],
) {
  return {
    queryKey: getApiV2PokemonFormIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-form'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonFormIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-form']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonFormIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-form']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PokemonFormIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-form'].get({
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

export function getApiV2PokemonFormIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-form']>[0]>,
) {
  return ['api', '/api/v2/pokemon-form/{id}/', toValue(params)] as const
}

export function getApiV2PokemonFormIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-form']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PokemonFormIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-form'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonFormIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-form']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonFormIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-form']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PokemonFormIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-form'](toValue(params)).get({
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

export function getApiV2PokemonHabitatIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-habitat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-habitat/', keyArgs] as const
}

export function getApiV2PokemonHabitatIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['pokemon-habitat']['get']>[0],
) {
  return {
    queryKey: getApiV2PokemonHabitatIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-habitat'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonHabitatIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-habitat']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonHabitatIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-habitat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PokemonHabitatIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-habitat'].get({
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

export function getApiV2PokemonHabitatIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-habitat']>[0]>,
) {
  return ['api', '/api/v2/pokemon-habitat/{id}/', toValue(params)] as const
}

export function getApiV2PokemonHabitatIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-habitat']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PokemonHabitatIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-habitat'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonHabitatIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-habitat']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonHabitatIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-habitat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PokemonHabitatIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-habitat'](toValue(params)).get({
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

export function getApiV2PokemonShapeIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-shape']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-shape/', keyArgs] as const
}

export function getApiV2PokemonShapeIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['pokemon-shape']['get']>[0],
) {
  return {
    queryKey: getApiV2PokemonShapeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-shape'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonShapeIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-shape']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonShapeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-shape']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PokemonShapeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-shape'].get({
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

export function getApiV2PokemonShapeIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-shape']>[0]>,
) {
  return ['api', '/api/v2/pokemon-shape/{id}/', toValue(params)] as const
}

export function getApiV2PokemonShapeIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-shape']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PokemonShapeIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-shape'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonShapeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-shape']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonShapeIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-shape']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PokemonShapeIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-shape'](toValue(params)).get({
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

export function getApiV2PokemonSpeciesIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokemon-species']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokemon-species/', keyArgs] as const
}

export function getApiV2PokemonSpeciesIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['pokemon-species']['get']>[0],
) {
  return {
    queryKey: getApiV2PokemonSpeciesIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-species'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonSpeciesIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokemon-species']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonSpeciesIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokemon-species']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PokemonSpeciesIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-species'].get({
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

export function getApiV2PokemonSpeciesIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-species']>[0]>,
) {
  return ['api', '/api/v2/pokemon-species/{id}/', toValue(params)] as const
}

export function getApiV2PokemonSpeciesIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-species']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PokemonSpeciesIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokemon-species'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonSpeciesIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokemon-species']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonSpeciesIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokemon-species']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PokemonSpeciesIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokemon-species'](toValue(params)).get({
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

export function getApiV2PokeathlonStatIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['pokeathlon-stat']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/pokeathlon-stat/', keyArgs] as const
}

export function getApiV2PokeathlonStatIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['pokeathlon-stat']['get']>[0],
) {
  return {
    queryKey: getApiV2PokeathlonStatIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokeathlon-stat'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokeathlonStatIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['pokeathlon-stat']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokeathlonStatIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['pokeathlon-stat']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2PokeathlonStatIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokeathlon-stat'].get({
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

export function getApiV2PokeathlonStatIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokeathlon-stat']>[0]>,
) {
  return ['api', '/api/v2/pokeathlon-stat/{id}/', toValue(params)] as const
}

export function getApiV2PokeathlonStatIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokeathlon-stat']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PokeathlonStatIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['pokeathlon-stat'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokeathlonStatIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['pokeathlon-stat']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokeathlonStatIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['pokeathlon-stat']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PokeathlonStatIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['pokeathlon-stat'](toValue(params)).get({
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

export function getApiV2RegionIndexQueryKey(
  options?: Parameters<typeof client.api.v2.region.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/region/', keyArgs] as const
}

export function getApiV2RegionIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.region.get>[0],
) {
  return {
    queryKey: getApiV2RegionIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.region.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2RegionIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.region.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.region.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.region.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.region.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2RegionIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.region.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2RegionIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.region.get({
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

export function getApiV2RegionIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.region>[0]>,
) {
  return ['api', '/api/v2/region/{id}/', toValue(params)] as const
}

export function getApiV2RegionIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.region>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.region>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2RegionIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .region(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2RegionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.region>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.region>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2RegionIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.region>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2RegionIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .region(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2StatIndexQueryKey(options?: Parameters<typeof client.api.v2.stat.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/stat/', keyArgs] as const
}

export function getApiV2StatIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.stat.get>[0],
) {
  return {
    queryKey: getApiV2StatIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.stat.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StatIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.stat.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.stat.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.stat.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.stat.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2StatIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.stat.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2StatIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.stat.get({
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

export function getApiV2StatIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.stat>[0]>,
) {
  return ['api', '/api/v2/stat/{id}/', toValue(params)] as const
}

export function getApiV2StatIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.stat>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.stat>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2StatIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .stat(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2StatIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.stat>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.stat>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2StatIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.stat>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2StatIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .stat(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2SuperContestEffectIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['super-contest-effect']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/super-contest-effect/', keyArgs] as const
}

export function getApiV2SuperContestEffectIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['super-contest-effect']['get']>[0],
) {
  return {
    queryKey: getApiV2SuperContestEffectIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['super-contest-effect'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2SuperContestEffectIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['super-contest-effect']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2SuperContestEffectIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['super-contest-effect']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2SuperContestEffectIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['super-contest-effect'].get({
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

export function getApiV2SuperContestEffectIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['super-contest-effect']>[0]>,
) {
  return ['api', '/api/v2/super-contest-effect/{id}/', toValue(params)] as const
}

export function getApiV2SuperContestEffectIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['super-contest-effect']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2SuperContestEffectIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['super-contest-effect'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2SuperContestEffectIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['super-contest-effect']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2SuperContestEffectIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['super-contest-effect']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2SuperContestEffectIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['super-contest-effect'](toValue(params)).get({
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

export function getApiV2TypeIndexQueryKey(options?: Parameters<typeof client.api.v2.type.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/type/', keyArgs] as const
}

export function getApiV2TypeIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.type.get>[0],
) {
  return {
    queryKey: getApiV2TypeIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.type.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TypeIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.type.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.type.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.type.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.type.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2TypeIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.type.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2TypeIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.type.get({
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

export function getApiV2TypeIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.type>[0]>,
) {
  return ['api', '/api/v2/type/{id}/', toValue(params)] as const
}

export function getApiV2TypeIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.type>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.type>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2TypeIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .type(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2TypeIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.type>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.type>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2TypeIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2TypeIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .type(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2VersionIndexQueryKey(
  options?: Parameters<typeof client.api.v2.version.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/version/', keyArgs] as const
}

export function getApiV2VersionIndexQueryOptions(
  options?: Parameters<typeof client.api.v2.version.get>[0],
) {
  return {
    queryKey: getApiV2VersionIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2VersionIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v2.version.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.v2.version.get>>, { error: null }>['data'],
          ReturnType<typeof getApiV2VersionIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v2.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2VersionIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2.version.get({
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

export function getApiV2VersionIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.version>[0]>,
) {
  return ['api', '/api/v2/version/{id}/', toValue(params)] as const
}

export function getApiV2VersionIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.version>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.version>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2VersionIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .version(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2VersionIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.version>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.version>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2VersionIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.version>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2VersionIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .version(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiV2VersionGroupIndexQueryKey(
  options?: Parameters<(typeof client.api.v2)['version-group']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v2/version-group/', keyArgs] as const
}

export function getApiV2VersionGroupIndexQueryOptions(
  options?: Parameters<(typeof client.api.v2)['version-group']['get']>[0],
) {
  return {
    queryKey: getApiV2VersionGroupIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['version-group'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2VersionGroupIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.v2)['version-group']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2VersionGroupIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v2)['version-group']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiV2VersionGroupIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['version-group'].get({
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

export function getApiV2VersionGroupIdIndexQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['version-group']>[0]>,
) {
  return ['api', '/api/v2/version-group/{id}/', toValue(params)] as const
}

export function getApiV2VersionGroupIdIndexQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['version-group']>[0]>,
  options?: Parameters<ReturnType<(typeof client.api.v2)['version-group']>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2VersionGroupIdIndexQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2['version-group'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2VersionGroupIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.api.v2)['version-group']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.api.v2)['version-group']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2VersionGroupIdIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.api.v2)['version-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2VersionGroupIdIndexQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2['version-group'](toValue(params)).get({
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

export function getApiV2PokemonPokemonIdEncountersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.pokemon>[0]>,
) {
  return ['api', '/api/v2/pokemon/{pokemon_id}/encounters', toValue(params)] as const
}

export function getApiV2PokemonPokemonIdEncountersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.pokemon>[0]>,
  options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiV2PokemonPokemonIdEncountersQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.v2
        .pokemon(toValue(params))
        .encounters.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiV2PokemonPokemonIdEncounters<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.v2.pokemon>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiV2PokemonPokemonIdEncountersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v2.pokemon>['encounters']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiV2PokemonPokemonIdEncountersQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.v2
          .pokemon(toValue(params))
          .encounters.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
