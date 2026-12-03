import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1AutnumAutnumIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.autnum>[0]>,
) {
  return ['v1', '/v1/autnum/{autnumId}', toValue(params)] as const
}

export function getV1AutnumAutnumIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.autnum>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.autnum>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AutnumAutnumIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .autnum(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AutnumAutnumId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.autnum>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.autnum>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AutnumAutnumIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.autnum>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AutnumAutnumIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .autnum(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DomainDomainNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domain>[0]>,
) {
  return ['v1', '/v1/domain/{domainName}', toValue(params)] as const
}

export function getV1DomainDomainNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domain>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.domain>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DomainDomainNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .domain(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DomainDomainName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domain>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domain>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DomainDomainNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.domain>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DomainDomainNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .domain(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DomainsQueryKey() {
  return ['v1', '/v1/domains'] as const
}

export function getV1DomainsQueryOptions(options?: Parameters<typeof client.v1.domains.get>[0]) {
  return {
    queryKey: getV1DomainsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getV1DomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DomainsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.domains.get({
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

export function getV1EntitiesQueryKey() {
  return ['v1', '/v1/entities'] as const
}

export function getV1EntitiesQueryOptions(options?: Parameters<typeof client.v1.entities.get>[0]) {
  return {
    queryKey: getV1EntitiesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.entities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Entities<
  TData = Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.entities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.entities.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EntitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.entities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EntitiesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.entities.get({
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

export function getV1EntityEntityIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.entity>[0]>,
) {
  return ['v1', '/v1/entity/{entityId}', toValue(params)] as const
}

export function getV1EntityEntityIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.entity>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.entity>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EntityEntityIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .entity(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EntityEntityId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.entity>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.entity>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EntityEntityIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.entity>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EntityEntityIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .entity(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1HelpQueryKey() {
  return ['v1', '/v1/help'] as const
}

export function getV1HelpQueryOptions(options?: Parameters<typeof client.v1.help.get>[0]) {
  return {
    queryKey: getV1HelpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.help.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Help<
  TData = Extract<Awaited<ReturnType<typeof client.v1.help.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.help.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.help.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.help.get>>, { error: null }>['data'],
          ReturnType<typeof getV1HelpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.help.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1HelpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.help.get({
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

export function getV1IpQueryKey() {
  return ['v1', '/v1/ip'] as const
}

export function getV1IpQueryOptions(options?: Parameters<typeof client.v1.ip.get>[0]) {
  return {
    queryKey: getV1IpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Ip<
  TData = Extract<Awaited<ReturnType<typeof client.v1.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.ip.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.ip.get>>, { error: null }>['data'],
          ReturnType<typeof getV1IpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1IpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ip.get({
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

export function getV1IpIpIdIpId1QueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.ip>>[0]>,
) {
  return ['v1', '/v1/ip/{ipId}/{ipId1}', toValue(params), toValue(params2)] as const
}

export function getV1IpIpIdIpId1QueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.ip>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.ip>>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IpIpIdIpId1QueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .ip(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1IpIpIdIpId1<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.ip>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.ip>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IpIpIdIpId1QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.ip>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1IpIpIdIpId1QueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .ip(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1NameserverNameserverIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.nameserver>[0]>,
) {
  return ['v1', '/v1/nameserver/{nameserverId}', toValue(params)] as const
}

export function getV1NameserverNameserverIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.nameserver>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.nameserver>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameserverNameserverIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .nameserver(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1NameserverNameserverId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.nameserver>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.nameserver>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameserverNameserverIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.nameserver>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameserverNameserverIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .nameserver(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1NameserversQueryKey() {
  return ['v1', '/v1/nameservers'] as const
}

export function getV1NameserversQueryOptions(
  options?: Parameters<typeof client.v1.nameservers.get>[0],
) {
  return {
    queryKey: getV1NameserversQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.nameservers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Nameservers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.nameservers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.nameservers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.nameservers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.nameservers.get>>, { error: null }>['data'],
          ReturnType<typeof getV1NameserversQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.nameservers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1NameserversQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.nameservers.get({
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
