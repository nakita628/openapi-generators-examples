import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getIpKey() {
  return ['ip'] as const
}

export function getIpTxtKey() {
  return ['ip.txt'] as const
}

export function getTimezoneKey() {
  return ['timezone'] as const
}

export function getTimezoneTxtKey() {
  return ['timezone.txt'] as const
}

export function getIpQueryKey() {
  return ['ip', '/ip'] as const
}

export function getIpQueryOptions(options?: Parameters<typeof client.ip.get>[0]) {
  return {
    queryKey: getIpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIp<
  TData = Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
          ReturnType<typeof getIpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ip.get({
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

export function getIpTxtQueryKey() {
  return ['ip.txt', '/ip.txt'] as const
}

export function getIpTxtQueryOptions(options?: Parameters<(typeof client)['ip.txt']['get']>[0]) {
  return {
    queryKey: getIpTxtQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['ip.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIpTxt<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>, { error: null }>['data'],
          ReturnType<typeof getIpTxtQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ip.txt']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIpTxtQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['ip.txt'].get({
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

export function getIpIpv4QueryKey(params: MaybeRefOrGetter<Parameters<typeof client.ip>[0]>) {
  return ['ip', '/ip/{ipv4}', toValue(params)] as const
}

export function getIpIpv4QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getIpIpv4QueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIpIpv4<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getIpIpv4QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getIpIpv4QueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTimezoneQueryKey() {
  return ['timezone', '/timezone'] as const
}

export function getTimezoneQueryOptions(options?: Parameters<typeof client.timezone.get>[0]) {
  return {
    queryKey: getTimezoneQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.timezone.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimezone<
  TData = Extract<Awaited<ReturnType<typeof client.timezone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timezone.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.timezone.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.timezone.get>>, { error: null }>['data'],
          ReturnType<typeof getTimezoneQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timezone.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimezoneQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.timezone.get({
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

export function getTimezoneTxtQueryKey() {
  return ['timezone.txt', '/timezone.txt'] as const
}

export function getTimezoneTxtQueryOptions(
  options?: Parameters<(typeof client)['timezone.txt']['get']>[0],
) {
  return {
    queryKey: getTimezoneTxtQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['timezone.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTimezoneTxt<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimezoneTxtQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['timezone.txt']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTimezoneTxtQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['timezone.txt'].get({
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

export function getTimezoneAreaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.timezone>[0]>,
) {
  return ['timezone', '/timezone/{area}', toValue(params)] as const
}

export function getTimezoneAreaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.timezone>[0]>,
  options?: Parameters<ReturnType<typeof client.timezone>['get']>[0],
) {
  return {
    queryKey: computed(() => getTimezoneAreaQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .timezone(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTimezoneArea<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.timezone>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimezoneAreaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.timezone>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTimezoneAreaQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .timezone(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTimezoneAreaLocationQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.timezone>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.timezone>>[0]>,
) {
  return ['timezone', '/timezone/{area}/{location}', toValue(params), toValue(params2)] as const
}

export function getTimezoneAreaLocationQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.timezone>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.timezone>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.timezone>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTimezoneAreaLocationQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .timezone(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTimezoneAreaLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.timezone>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.timezone>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimezoneAreaLocationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.timezone>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTimezoneAreaLocationQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .timezone(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTimezoneAreaLocationRegionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.timezone>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.timezone>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.timezone>>>[0]>,
) {
  return [
    'timezone',
    '/timezone/{area}/{location}/{region}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getTimezoneAreaLocationRegionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.timezone>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.timezone>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.timezone>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getTimezoneAreaLocationRegionQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .timezone(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTimezoneAreaLocationRegion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.timezone>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.timezone>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.timezone>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTimezoneAreaLocationRegionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTimezoneAreaLocationRegionQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .timezone(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
