import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getIpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip.get>>['error'], null>,
>(options?: Parameters<typeof client.ip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpQueryKey>
  >({
    queryKey: getIpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIp<
  TData = Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ip.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.ip.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ip.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIpTxtQueryKey() {
  return ['ip.txt', '/ip.txt'] as const
}

export function getIpTxtQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['ip.txt']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpTxtQueryKey>
  >({
    queryKey: getIpTxtQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['ip.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIpTxt<
  TData = Extract<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client)['ip.txt']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIpTxtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['ip.txt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpTxtQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIpIpv4QueryKey(params: Parameters<typeof client.ip>[0]) {
  return ['ip', '/ip/{ipv4}', params] as const
}

export function getIpIpv4QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ip>[0],
  options?: Parameters<ReturnType<typeof client.ip>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIpIpv4QueryKey>
  >({
    queryKey: getIpIpv4QueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .ip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIpIpv4<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.ip>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIpIpv4QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.ip>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIpIpv4QueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getTimezoneQueryKey() {
  return ['timezone', '/timezone'] as const
}

export function getTimezoneQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.timezone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timezone.get>>['error'], null>,
>(options?: Parameters<typeof client.timezone.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.timezone.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimezoneQueryKey>
  >({
    queryKey: getTimezoneQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.timezone.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTimezone<
  TData = Extract<Awaited<ReturnType<typeof client.timezone.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.timezone.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.timezone.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTimezoneQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.timezone.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTimezoneQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTimezoneTxtQueryKey() {
  return ['timezone.txt', '/timezone.txt'] as const
}

export function getTimezoneTxtQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['timezone.txt']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimezoneTxtQueryKey>
  >({
    queryKey: getTimezoneTxtQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['timezone.txt'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTimezoneTxt<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['timezone.txt']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTimezoneTxtQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['timezone.txt']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTimezoneTxtQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTimezoneAreaQueryKey(params: Parameters<typeof client.timezone>[0]) {
  return ['timezone', '/timezone/{area}', params] as const
}

export function getTimezoneAreaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.timezone>[0],
  options?: Parameters<ReturnType<typeof client.timezone>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimezoneAreaQueryKey>
  >({
    queryKey: getTimezoneAreaQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .timezone(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTimezoneArea<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.timezone>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.timezone>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTimezoneAreaQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.timezone>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTimezoneAreaQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getTimezoneAreaLocationQueryKey(
  params: Parameters<typeof client.timezone>[0],
  params2: Parameters<ReturnType<typeof client.timezone>>[0],
) {
  return ['timezone', '/timezone/{area}/{location}', params, params2] as const
}

export function getTimezoneAreaLocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.timezone>[0],
  params2: Parameters<ReturnType<typeof client.timezone>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.timezone>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimezoneAreaLocationQueryKey>
  >({
    queryKey: getTimezoneAreaLocationQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .timezone(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTimezoneAreaLocation<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.timezone>[0],
  params2: () => Parameters<ReturnType<typeof client.timezone>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.timezone>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTimezoneAreaLocationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.timezone>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTimezoneAreaLocationQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getTimezoneAreaLocationRegionQueryKey(
  params: Parameters<typeof client.timezone>[0],
  params2: Parameters<ReturnType<typeof client.timezone>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.timezone>>>[0],
) {
  return ['timezone', '/timezone/{area}/{location}/{region}', params, params2, params3] as const
}

export function getTimezoneAreaLocationRegionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.timezone>[0],
  params2: Parameters<ReturnType<typeof client.timezone>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.timezone>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimezoneAreaLocationRegionQueryKey>
  >({
    queryKey: getTimezoneAreaLocationRegionQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .timezone(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTimezoneAreaLocationRegion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.timezone>[0],
  params2: () => Parameters<ReturnType<typeof client.timezone>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.timezone>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTimezoneAreaLocationRegionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client.timezone>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getTimezoneAreaLocationRegionQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
