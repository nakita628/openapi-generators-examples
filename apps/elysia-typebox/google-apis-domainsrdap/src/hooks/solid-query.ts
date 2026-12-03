import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AutnumAutnumIdQueryKey(params: Parameters<typeof client.v1.autnum>[0]) {
  return ['v1', '/v1/autnum/{autnumId}', params] as const
}

export function getV1AutnumAutnumIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.autnum>[0],
  options?: Parameters<ReturnType<typeof client.v1.autnum>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1AutnumAutnumIdQueryKey>
  >({
    queryKey: getV1AutnumAutnumIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .autnum(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1AutnumAutnumId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.autnum>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1AutnumAutnumIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.autnum>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1AutnumAutnumIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1DomainDomainNameQueryKey(params: Parameters<typeof client.v1.domain>[0]) {
  return ['v1', '/v1/domain/{domainName}', params] as const
}

export function getV1DomainDomainNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.domain>[0],
  options?: Parameters<ReturnType<typeof client.v1.domain>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainDomainNameQueryKey>
  >({
    queryKey: getV1DomainDomainNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .domain(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1DomainDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.domain>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1DomainDomainNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domain>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1DomainDomainNameQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1DomainsQueryKey() {
  return ['v1', '/v1/domains'] as const
}

export function getV1DomainsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.domains.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainsQueryKey>
  >({
    queryKey: getV1DomainsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1DomainsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domains.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1DomainsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1EntitiesQueryKey() {
  return ['v1', '/v1/entities'] as const
}

export function getV1EntitiesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entities.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.entities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1EntitiesQueryKey>
  >({
    queryKey: getV1EntitiesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Entities<
  TData = Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entities.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1EntitiesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.entities.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EntitiesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1EntityEntityIdQueryKey(params: Parameters<typeof client.v1.entity>[0]) {
  return ['v1', '/v1/entity/{entityId}', params] as const
}

export function getV1EntityEntityIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.entity>[0],
  options?: Parameters<ReturnType<typeof client.v1.entity>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1EntityEntityIdQueryKey>
  >({
    queryKey: getV1EntityEntityIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .entity(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1EntityEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.entity>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1EntityEntityIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.entity>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EntityEntityIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getV1HelpQueryKey() {
  return ['v1', '/v1/help'] as const
}

export function getV1HelpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.help.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.help.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.help.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.help.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1HelpQueryKey>
  >({
    queryKey: getV1HelpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.help.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Help<
  TData = Extract<Awaited<ReturnType<typeof client.v1.help.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.help.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.help.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1HelpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.help.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1HelpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1IpQueryKey() {
  return ['v1', '/v1/ip'] as const
}

export function getV1IpQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ip.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.ip.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ip.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1IpQueryKey>
  >({
    queryKey: getV1IpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Ip<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ip.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.ip.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1IpQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ip.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1IpQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1IpIpIdIpId1QueryKey(
  params: Parameters<typeof client.v1.ip>[0],
  params2: Parameters<ReturnType<typeof client.v1.ip>>[0],
) {
  return ['v1', '/v1/ip/{ipId}/{ipId1}', params, params2] as const
}

export function getV1IpIpIdIpId1QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.ip>[0],
  params2: Parameters<ReturnType<typeof client.v1.ip>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.ip>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1IpIpIdIpId1QueryKey>
  >({
    queryKey: getV1IpIpIdIpId1QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .ip(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1IpIpIdIpId1<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.ip>[0],
  params2: () => Parameters<ReturnType<typeof client.v1.ip>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1IpIpIdIpId1QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.ip>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1IpIpIdIpId1QueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1NameserverNameserverIdQueryKey(
  params: Parameters<typeof client.v1.nameserver>[0],
) {
  return ['v1', '/v1/nameserver/{nameserverId}', params] as const
}

export function getV1NameserverNameserverIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.nameserver>[0],
  options?: Parameters<ReturnType<typeof client.v1.nameserver>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameserverNameserverIdQueryKey>
  >({
    queryKey: getV1NameserverNameserverIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .nameserver(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1NameserverNameserverId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.nameserver>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1NameserverNameserverIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.nameserver>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1NameserverNameserverIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1NameserversQueryKey() {
  return ['v1', '/v1/nameservers'] as const
}

export function getV1NameserversQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.nameservers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.nameservers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.nameservers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.nameservers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameserversQueryKey>
  >({
    queryKey: getV1NameserversQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.nameservers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Nameservers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.nameservers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.nameservers.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.nameservers.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1NameserversQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.nameservers.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1NameserversQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
