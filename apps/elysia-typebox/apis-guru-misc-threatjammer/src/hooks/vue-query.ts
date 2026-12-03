import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1AllowlistPrivateMutationKey() {
  return ['v1', '/v1/allowlist/private', 'POST'] as const
}

export function getPostV1AllowlistPrivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.allowlist.private.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.allowlist.private.post>[0]
      options?: Parameters<typeof client.v1.allowlist.private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AllowlistPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.private.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AllowlistPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.allowlist.private.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.allowlist.private.post>[0]
            options?: Parameters<typeof client.v1.allowlist.private.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AllowlistPrivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AllowlistPrivateAllQueryKey() {
  return ['v1', '/v1/allowlist/private/all'] as const
}

export function getV1AllowlistPrivateAllQueryOptions(
  options?: Parameters<typeof client.v1.allowlist.private.all.get>[0],
) {
  return {
    queryKey: getV1AllowlistPrivateAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist.private.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPrivateAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.allowlist.private.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPrivateAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.allowlist.private.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AllowlistPrivateAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist.private.all.get({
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

export function getV1AllowlistPrivateAllResourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private.all>[0]>,
) {
  return ['v1', '/v1/allowlist/private/all/{resource_type}', toValue(params)] as const
}

export function getV1AllowlistPrivateAllResourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private.all>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.allowlist.private.all>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AllowlistPrivateAllResourceTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist.private
        .all(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPrivateAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private.all>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.all>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPrivateAllResourceTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AllowlistPrivateAllResourceTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist.private
          .all(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AllowlistPrivateIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private.ip>[0]>,
) {
  return ['v1', '/v1/allowlist/private/ip/{address}', toValue(params)] as const
}

export function getV1AllowlistPrivateIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.allowlist.private.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AllowlistPrivateIpAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist.private
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPrivateIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPrivateIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AllowlistPrivateIpAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist.private
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AllowlistPrivateAllowlistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
) {
  return ['v1', '/v1/allowlist/private/{allowlist_id}', toValue(params)] as const
}

export function getV1AllowlistPrivateAllowlistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AllowlistPrivateAllowlistIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist
        .private(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPrivateAllowlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPrivateAllowlistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AllowlistPrivateAllowlistIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist
          .private(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AllowlistPrivateAllowlistIdMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}', 'PUT'] as const
}

export function getPutV1AllowlistPrivateAllowlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.private>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPrivateAllowlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.private(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPrivateAllowlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.allowlist.private>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPrivateAllowlistIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AllowlistPrivateAllowlistIdMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}', 'DELETE'] as const
}

export function getDeleteV1AllowlistPrivateAllowlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.allowlist.private>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AllowlistPrivateAllowlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist
        .private(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AllowlistPrivateAllowlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.allowlist.private>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AllowlistPrivateAllowlistIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AllowlistPrivateAllowlistIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
) {
  return ['v1', '/v1/allowlist/private/{allowlist_id}/content', toValue(params)] as const
}

export function getV1AllowlistPrivateAllowlistIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AllowlistPrivateAllowlistIdContentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist
        .private(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPrivateAllowlistIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPrivateAllowlistIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AllowlistPrivateAllowlistIdContentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist
          .private(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AllowlistPrivateAllowlistIdContentMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}/content', 'PUT'] as const
}

export function getPutV1AllowlistPrivateAllowlistIdContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPrivateAllowlistIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist
        .private(toValue(params))
        .content.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPrivateAllowlistIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.allowlist.private>['content']['put']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPrivateAllowlistIdContentMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AllowlistPrivateAllowlistIdContentMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}/content', 'DELETE'] as const
}

export function getDeleteV1AllowlistPrivateAllowlistIdContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AllowlistPrivateAllowlistIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist
        .private(toValue(params))
        .content.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AllowlistPrivateAllowlistIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.allowlist.private>['content']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.allowlist.private>['content']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.allowlist.private>['content']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AllowlistPrivateAllowlistIdContentMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1AllowlistPrivateAllowlistIdOriginMutationKey() {
  return ['v1', '/v1/allowlist/private/{allowlist_id}/origin', 'PUT'] as const
}

export function getPutV1AllowlistPrivateAllowlistIdOriginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPrivateAllowlistIdOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist
        .private(toValue(params))
        .origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPrivateAllowlistIdOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.allowlist.private>['origin']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPrivateAllowlistIdOriginMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AllowlistPublicAllQueryKey() {
  return ['v1', '/v1/allowlist/public/all'] as const
}

export function getV1AllowlistPublicAllQueryOptions(
  options?: Parameters<typeof client.v1.allowlist.public.all.get>[0],
) {
  return {
    queryKey: getV1AllowlistPublicAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist.public.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPublicAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.allowlist.public.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPublicAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.allowlist.public.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AllowlistPublicAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist.public.all.get({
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

export function getV1AllowlistPublicAllResourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public.all>[0]>,
) {
  return ['v1', '/v1/allowlist/public/all/{resource_type}', toValue(params)] as const
}

export function getV1AllowlistPublicAllResourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public.all>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.allowlist.public.all>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AllowlistPublicAllResourceTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist.public
        .all(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPublicAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public.all>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.all>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPublicAllResourceTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AllowlistPublicAllResourceTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist.public
          .all(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AllowlistPublicIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public.ip>[0]>,
) {
  return ['v1', '/v1/allowlist/public/ip/{address}', toValue(params)] as const
}

export function getV1AllowlistPublicIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.allowlist.public.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AllowlistPublicIpAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist.public
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPublicIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPublicIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AllowlistPublicIpAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist.public
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AllowlistPublicOwnedQueryKey() {
  return ['v1', '/v1/allowlist/public/owned'] as const
}

export function getV1AllowlistPublicOwnedQueryOptions(
  options?: Parameters<typeof client.v1.allowlist.public.owned.get>[0],
) {
  return {
    queryKey: getV1AllowlistPublicOwnedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist.public.owned.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPublicOwned<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.allowlist.public.owned.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPublicOwnedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.allowlist.public.owned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AllowlistPublicOwnedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist.public.owned.get({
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

export function getV1AllowlistPublicOwnedResourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public.owned>[0]>,
) {
  return ['v1', '/v1/allowlist/public/owned/{resource_type}', toValue(params)] as const
}

export function getV1AllowlistPublicOwnedResourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public.owned>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.allowlist.public.owned>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AllowlistPublicOwnedResourceTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist.public
        .owned(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPublicOwnedResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public.owned>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public.owned>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPublicOwnedResourceTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public.owned>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AllowlistPublicOwnedResourceTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist.public
          .owned(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AllowlistPublicAllowlistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public>[0]>,
) {
  return ['v1', '/v1/allowlist/public/{allowlist_id}', toValue(params)] as const
}

export function getV1AllowlistPublicAllowlistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AllowlistPublicAllowlistIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.allowlist
        .public(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AllowlistPublicAllowlistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AllowlistPublicAllowlistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AllowlistPublicAllowlistIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.allowlist
          .public(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1AllowlistPublicAllowlistIdMutationKey() {
  return ['v1', '/v1/allowlist/public/{allowlist_id}', 'PUT'] as const
}

export function getPutV1AllowlistPublicAllowlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.public>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPublicAllowlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist.public(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPublicAllowlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.allowlist.public>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPublicAllowlistIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1AllowlistPublicAllowlistIdMutationKey() {
  return ['v1', '/v1/allowlist/public/{allowlist_id}', 'DELETE'] as const
}

export function getDeleteV1AllowlistPublicAllowlistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.allowlist.public>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1AllowlistPublicAllowlistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist
        .public(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1AllowlistPublicAllowlistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.allowlist.public>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1AllowlistPublicAllowlistIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1AllowlistPublicAllowlistIdOriginMutationKey() {
  return ['v1', '/v1/allowlist/public/{allowlist_id}/origin', 'PUT'] as const
}

export function getPutV1AllowlistPublicAllowlistIdOriginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1AllowlistPublicAllowlistIdOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.allowlist
        .public(toValue(params))
        .origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1AllowlistPublicAllowlistIdOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.allowlist.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.allowlist.public>['origin']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1AllowlistPublicAllowlistIdOriginMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AsnIpIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn.ip>[0]>,
) {
  return ['v1', '/v1/asn/ip/{ip_address}', toValue(params)] as const
}

export function getV1AsnIpIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.asn.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AsnIpIpAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.asn
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AsnIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AsnIpIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AsnIpIpAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.asn
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AsnPrefixMutationKey() {
  return ['v1', '/v1/asn/prefix', 'POST'] as const
}

export function getPostV1AsnPrefixMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.prefix.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.asn.prefix.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.asn.prefix.post>[0]
      options?: Parameters<typeof client.v1.asn.prefix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AsnPrefixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.asn.prefix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AsnPrefix<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.prefix.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.asn.prefix.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.asn.prefix.post>[0]
            options?: Parameters<typeof client.v1.asn.prefix.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AsnPrefixMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AsnRegistryAllQueryKey() {
  return ['v1', '/v1/asn/registry/all'] as const
}

export function getV1AsnRegistryAllQueryOptions(
  options?: Parameters<typeof client.v1.asn.registry.all.get>[0],
) {
  return {
    queryKey: getV1AsnRegistryAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.asn.registry.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AsnRegistryAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.asn.registry.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AsnRegistryAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.asn.registry.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AsnRegistryAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.asn.registry.all.get({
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

export function getV1AsnRegistryCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn.registry>[0]>,
) {
  return ['v1', '/v1/asn/registry/{code}', toValue(params)] as const
}

export function getV1AsnRegistryCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn.registry>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.asn.registry>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AsnRegistryCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.asn
        .registry(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AsnRegistryCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn.registry>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn.registry>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AsnRegistryCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn.registry>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AsnRegistryCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.asn
          .registry(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AsnStatusAllQueryKey() {
  return ['v1', '/v1/asn/status/all'] as const
}

export function getV1AsnStatusAllQueryOptions(
  options?: Parameters<typeof client.v1.asn.status.all.get>[0],
) {
  return {
    queryKey: getV1AsnStatusAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.asn.status.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1AsnStatusAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.asn.status.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.asn.status.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.asn.status.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.asn.status.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AsnStatusAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.asn.status.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1AsnStatusAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.asn.status.all.get({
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

export function getV1AsnStatusCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn.status>[0]>,
) {
  return ['v1', '/v1/asn/status/{code}', toValue(params)] as const
}

export function getV1AsnStatusCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn.status>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.asn.status>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AsnStatusCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.asn
        .status(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AsnStatusCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn.status>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn.status>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AsnStatusCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn.status>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AsnStatusCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.asn
          .status(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AsnNumberQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn>[0]>,
) {
  return ['v1', '/v1/asn/{number}', toValue(params)] as const
}

export function getV1AsnNumberQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.asn>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AsnNumberQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .asn(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AsnNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AsnNumberQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AsnNumberQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .asn(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1AsnNumberPrefixesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn>[0]>,
) {
  return ['v1', '/v1/asn/{number}/prefixes', toValue(params)] as const
}

export function getV1AsnNumberPrefixesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.asn>['prefixes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AsnNumberPrefixesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .asn(toValue(params))
        .prefixes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AsnNumberPrefixes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.asn>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.asn>['prefixes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AsnNumberPrefixesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.asn>['prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AsnNumberPrefixesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .asn(toValue(params))
          .prefixes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1AssessIpMutationKey() {
  return ['v1', '/v1/assess/ip', 'POST'] as const
}

export function getPostV1AssessIpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assess.ip.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.assess.ip.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.assess.ip.post>[0]
      options?: Parameters<typeof client.v1.assess.ip.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AssessIpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.assess.ip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AssessIp<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assess.ip.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.assess.ip.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.assess.ip.post>[0]
            options?: Parameters<typeof client.v1.assess.ip.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AssessIpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AssessIpCsvMutationKey() {
  return ['v1', '/v1/assess/ip/csv', 'POST'] as const
}

export function getPostV1AssessIpCsvMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assess.ip.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.assess.ip.csv.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.assess.ip.csv.post>[0]
      options?: Parameters<typeof client.v1.assess.ip.csv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AssessIpCsvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.assess.ip.csv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AssessIpCsv<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.assess.ip.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.assess.ip.csv.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.assess.ip.csv.post>[0]
            options?: Parameters<typeof client.v1.assess.ip.csv.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AssessIpCsvMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1AssessIpIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assess.ip>[0]>,
) {
  return ['v1', '/v1/assess/ip/{ip_address}', toValue(params)] as const
}

export function getV1AssessIpIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assess.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.assess.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1AssessIpIpAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.assess
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1AssessIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.assess.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.assess.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1AssessIpIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.assess.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1AssessIpIpAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.assess
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DatacenterIpIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datacenter.ip>[0]>,
) {
  return ['v1', '/v1/datacenter/ip/{ip_address}', toValue(params)] as const
}

export function getV1DatacenterIpIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datacenter.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datacenter.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatacenterIpIpAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.datacenter
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatacenterIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datacenter.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datacenter.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatacenterIpIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datacenter.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatacenterIpIpAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.datacenter
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DatacenterPrefixMutationKey() {
  return ['v1', '/v1/datacenter/prefix', 'POST'] as const
}

export function getPostV1DatacenterPrefixMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datacenter.prefix.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.datacenter.prefix.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.datacenter.prefix.post>[0]
      options?: Parameters<typeof client.v1.datacenter.prefix.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DatacenterPrefixMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.datacenter.prefix.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DatacenterPrefix<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datacenter.prefix.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.datacenter.prefix.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.datacenter.prefix.post>[0]
            options?: Parameters<typeof client.v1.datacenter.prefix.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DatacenterPrefixMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DatacenterDatacenterIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datacenter>[0]>,
) {
  return ['v1', '/v1/datacenter/{datacenter_id}', toValue(params)] as const
}

export function getV1DatacenterDatacenterIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datacenter>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datacenter>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatacenterDatacenterIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datacenter(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatacenterDatacenterId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datacenter>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatacenterDatacenterIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datacenter>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatacenterDatacenterIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datacenter(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DatacenterDatacenterIdPrefixesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datacenter>[0]>,
) {
  return ['v1', '/v1/datacenter/{datacenter_id}/prefixes', toValue(params)] as const
}

export function getV1DatacenterDatacenterIdPrefixesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datacenter>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatacenterDatacenterIdPrefixesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .datacenter(toValue(params))
        .prefixes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatacenterDatacenterIdPrefixes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.datacenter>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatacenterDatacenterIdPrefixesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.datacenter>['prefixes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatacenterDatacenterIdPrefixesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .datacenter(toValue(params))
          .prefixes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DatasetIpQueryKey() {
  return ['v1', '/v1/dataset/ip'] as const
}

export function getV1DatasetIpQueryOptions(
  options?: Parameters<typeof client.v1.dataset.ip.get>[0],
) {
  return {
    queryKey: getV1DatasetIpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.dataset.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetIp<
  TData = Extract<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.dataset.ip.get>>, { error: null }>['data'],
          ReturnType<typeof getV1DatasetIpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.dataset.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DatasetIpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.dataset.ip.get({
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

export function getV1DatasetIpNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset.ip>[0]>,
) {
  return ['v1', '/v1/dataset/ip/{name}', toValue(params)] as const
}

export function getV1DatasetIpNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.dataset.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DatasetIpNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.dataset
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DatasetIpName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.dataset.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.dataset.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DatasetIpNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.dataset.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DatasetIpNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.dataset
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DenylistPrivateMutationKey() {
  return ['v1', '/v1/denylist/private', 'POST'] as const
}

export function getPostV1DenylistPrivateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.denylist.private.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.denylist.private.post>[0]
      options?: Parameters<typeof client.v1.denylist.private.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DenylistPrivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.private.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DenylistPrivate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.private.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.private.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.denylist.private.post>[0]
            options?: Parameters<typeof client.v1.denylist.private.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DenylistPrivateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DenylistPrivateAllQueryKey() {
  return ['v1', '/v1/denylist/private/all'] as const
}

export function getV1DenylistPrivateAllQueryOptions(
  options?: Parameters<typeof client.v1.denylist.private.all.get>[0],
) {
  return {
    queryKey: getV1DenylistPrivateAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.private.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPrivateAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.private.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPrivateAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.private.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DenylistPrivateAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.private.all.get({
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

export function getV1DenylistPrivateAllResourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private.all>[0]>,
) {
  return ['v1', '/v1/denylist/private/all/{resource_type}', toValue(params)] as const
}

export function getV1DenylistPrivateAllResourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private.all>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.denylist.private.all>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DenylistPrivateAllResourceTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.private
        .all(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPrivateAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private.all>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.all>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPrivateAllResourceTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DenylistPrivateAllResourceTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.private
          .all(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DenylistPrivateIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private.ip>[0]>,
) {
  return ['v1', '/v1/denylist/private/ip/{address}', toValue(params)] as const
}

export function getV1DenylistPrivateIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.denylist.private.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DenylistPrivateIpAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.private
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPrivateIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPrivateIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DenylistPrivateIpAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.private
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DenylistPrivateDenylistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
) {
  return ['v1', '/v1/denylist/private/{denylist_id}', toValue(params)] as const
}

export function getV1DenylistPrivateDenylistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.denylist.private>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DenylistPrivateDenylistIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist
        .private(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPrivateDenylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPrivateDenylistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DenylistPrivateDenylistIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist
          .private(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1DenylistPrivateDenylistIdMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}', 'PUT'] as const
}

export function getPutV1DenylistPrivateDenylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.private>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPrivateDenylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.private(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPrivateDenylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.denylist.private>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.denylist.private>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPrivateDenylistIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1DenylistPrivateDenylistIdMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}', 'DELETE'] as const
}

export function getDeleteV1DenylistPrivateDenylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.denylist.private>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistPrivateDenylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist
        .private(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistPrivateDenylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.denylist.private>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.denylist.private>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DenylistPrivateDenylistIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DenylistPrivateDenylistIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
) {
  return ['v1', '/v1/denylist/private/{denylist_id}/content', toValue(params)] as const
}

export function getV1DenylistPrivateDenylistIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DenylistPrivateDenylistIdContentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist
        .private(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPrivateDenylistIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPrivateDenylistIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DenylistPrivateDenylistIdContentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist
          .private(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1DenylistPrivateDenylistIdContentMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}/content', 'PUT'] as const
}

export function getPutV1DenylistPrivateDenylistIdContentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPrivateDenylistIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist
        .private(toValue(params))
        .content.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPrivateDenylistIdContent<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPrivateDenylistIdContentMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1DenylistPrivateDenylistIdContentMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}/content', 'DELETE'] as const
}

export function getDeleteV1DenylistPrivateDenylistIdContentMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistPrivateDenylistIdContentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist
        .private(toValue(params))
        .content.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistPrivateDenylistIdContent<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['content']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.denylist.private>['content']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.denylist.private>['content']['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DenylistPrivateDenylistIdContentMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1DenylistPrivateDenylistIdOriginMutationKey() {
  return ['v1', '/v1/denylist/private/{denylist_id}/origin', 'PUT'] as const
}

export function getPutV1DenylistPrivateDenylistIdOriginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['origin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.private>['origin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.private>['origin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPrivateDenylistIdOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist
        .private(toValue(params))
        .origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPrivateDenylistIdOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.private>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.private>['origin']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.denylist.private>['origin']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.denylist.private>['origin']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPrivateDenylistIdOriginMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DenylistPublicAllQueryKey() {
  return ['v1', '/v1/denylist/public/all'] as const
}

export function getV1DenylistPublicAllQueryOptions(
  options?: Parameters<typeof client.v1.denylist.public.all.get>[0],
) {
  return {
    queryKey: getV1DenylistPublicAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.public.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPublicAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.public.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPublicAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.public.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DenylistPublicAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.public.all.get({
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

export function getV1DenylistPublicAllResourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public.all>[0]>,
) {
  return ['v1', '/v1/denylist/public/all/{resource_type}', toValue(params)] as const
}

export function getV1DenylistPublicAllResourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public.all>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.denylist.public.all>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DenylistPublicAllResourceTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.public
        .all(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPublicAllResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public.all>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.all>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPublicAllResourceTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public.all>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DenylistPublicAllResourceTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.public
          .all(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DenylistPublicIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public.ip>[0]>,
) {
  return ['v1', '/v1/denylist/public/ip/{address}', toValue(params)] as const
}

export function getV1DenylistPublicIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.denylist.public.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DenylistPublicIpAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.public
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPublicIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPublicIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DenylistPublicIpAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.public
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DenylistPublicOwnedQueryKey() {
  return ['v1', '/v1/denylist/public/owned'] as const
}

export function getV1DenylistPublicOwnedQueryOptions(
  options?: Parameters<typeof client.v1.denylist.public.owned.get>[0],
) {
  return {
    queryKey: getV1DenylistPublicOwnedQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.public.owned.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPublicOwned<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.public.owned.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPublicOwnedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.public.owned.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DenylistPublicOwnedQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.public.owned.get({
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

export function getV1DenylistPublicOwnedResourceTypeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public.owned>[0]>,
) {
  return ['v1', '/v1/denylist/public/owned/{resource_type}', toValue(params)] as const
}

export function getV1DenylistPublicOwnedResourceTypeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public.owned>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.denylist.public.owned>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DenylistPublicOwnedResourceTypeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.public
        .owned(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPublicOwnedResourceType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public.owned>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public.owned>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPublicOwnedResourceTypeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public.owned>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DenylistPublicOwnedResourceTypeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.public
          .owned(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1DenylistPublicDenylistIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public>[0]>,
) {
  return ['v1', '/v1/denylist/public/{denylist_id}', toValue(params)] as const
}

export function getV1DenylistPublicDenylistIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.denylist.public>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DenylistPublicDenylistIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist
        .public(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistPublicDenylistId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistPublicDenylistIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.public>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DenylistPublicDenylistIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist
          .public(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV1DenylistPublicDenylistIdMutationKey() {
  return ['v1', '/v1/denylist/public/{denylist_id}', 'PUT'] as const
}

export function getPutV1DenylistPublicDenylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.public>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.public>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPublicDenylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.public(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPublicDenylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.denylist.public>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.denylist.public>['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPublicDenylistIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1DenylistPublicDenylistIdMutationKey() {
  return ['v1', '/v1/denylist/public/{denylist_id}', 'DELETE'] as const
}

export function getDeleteV1DenylistPublicDenylistIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.denylist.public>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.public>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistPublicDenylistIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.public(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistPublicDenylistId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.denylist.public>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.denylist.public>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DenylistPublicDenylistIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1DenylistPublicDenylistIdOriginMutationKey() {
  return ['v1', '/v1/denylist/public/{denylist_id}/origin', 'PUT'] as const
}

export function getPutV1DenylistPublicDenylistIdOriginMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['origin']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.denylist.public>['origin']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.public>['origin']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DenylistPublicDenylistIdOriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist
        .public(toValue(params))
        .origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DenylistPublicDenylistIdOrigin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['origin']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.public>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.public>['origin']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.denylist.public>['origin']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.denylist.public>['origin']['put']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DenylistPublicDenylistIdOriginMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DenylistReportedIpQueryKey(
  options?: Parameters<typeof client.v1.denylist.reported.ip.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/denylist/reported/ip', keyArgs] as const
}

export function getV1DenylistReportedIpQueryOptions(
  options?: Parameters<typeof client.v1.denylist.reported.ip.get>[0],
) {
  return {
    queryKey: getV1DenylistReportedIpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.reported.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistReportedIp<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.reported.ip.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistReportedIpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.denylist.reported.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1DenylistReportedIpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.reported.ip.get({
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

export function getDeleteV1DenylistReportedIpAllMutationKey() {
  return ['v1', '/v1/denylist/reported/ip/all', 'DELETE'] as const
}

export function getDeleteV1DenylistReportedIpAllMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.denylist.reported.ip.all.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.denylist.reported.ip.all.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.denylist.reported.ip.all.delete>[0]
      options?: Parameters<typeof client.v1.denylist.reported.ip.all.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistReportedIpAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.reported.ip.all.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistReportedIpAll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.denylist.reported.ip.all.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.denylist.reported.ip.all.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.v1.denylist.reported.ip.all.delete>[0]
            options?: Parameters<typeof client.v1.denylist.reported.ip.all.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DenylistReportedIpAllMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DenylistReportedIpIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.reported.ip>[0]>,
) {
  return ['v1', '/v1/denylist/reported/ip/{ip_address}', toValue(params)] as const
}

export function getV1DenylistReportedIpIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.reported.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DenylistReportedIpIpAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.denylist.reported
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DenylistReportedIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.reported.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DenylistReportedIpIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DenylistReportedIpIpAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.denylist.reported
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1DenylistReportedIpIpAddressMutationKey() {
  return ['v1', '/v1/denylist/reported/ip/{ip_address}', 'DELETE'] as const
}

export function getDeleteV1DenylistReportedIpIpAddressMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.reported.ip>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DenylistReportedIpIpAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.denylist.reported
        .ip(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DenylistReportedIpIpAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.denylist.reported.ip>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.denylist.reported.ip>['delete']>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DenylistReportedIpIpAddressMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1GeoMutationKey() {
  return ['v1', '/v1/geo', 'POST'] as const
}

export function getPostV1GeoMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.geo.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.geo.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.geo.post>[0]
      options?: Parameters<typeof client.v1.geo.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GeoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.geo.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Geo<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.geo.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.geo.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.geo.post>[0]
            options?: Parameters<typeof client.v1.geo.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1GeoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1GeoCsvMutationKey() {
  return ['v1', '/v1/geo/csv', 'POST'] as const
}

export function getPostV1GeoCsvMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.geo.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.geo.csv.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.geo.csv.post>[0]
      options?: Parameters<typeof client.v1.geo.csv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1GeoCsvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.geo.csv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1GeoCsv<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.geo.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.geo.csv.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.geo.csv.post>[0]
            options?: Parameters<typeof client.v1.geo.csv.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1GeoCsvMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1GeoIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.geo>[0]>,
) {
  return ['v1', '/v1/geo/{ip_address}', toValue(params)] as const
}

export function getV1GeoIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.geo>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.geo>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1GeoIpAddressQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .geo(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1GeoIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.geo>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.geo>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1GeoIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.geo>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1GeoIpAddressQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .geo(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LogIpIdLogchangeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.log.ip.id>[0]>,
) {
  return ['v1', '/v1/log/ip/id/{logchange_id}', toValue(params)] as const
}

export function getV1LogIpIdLogchangeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.log.ip.id>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.log.ip.id>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LogIpIdLogchangeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.log.ip
        .id(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1LogIpIdLogchangeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.log.ip.id>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.log.ip.id>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LogIpIdLogchangeIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.log.ip.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1LogIpIdLogchangeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.log.ip
          .id(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LogIpIpAddressQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.log.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.log.ip>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/log/ip/{ip_address}', toValue(params), keyArgs] as const
}

export function getV1LogIpIpAddressQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.log.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.log.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LogIpIpAddressQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.log
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1LogIpIpAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.log.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.log.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LogIpIpAddressQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.log.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1LogIpIpAddressQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.log
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OriginQueryKey(options: Parameters<typeof client.v1.origin.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin', keyArgs] as const
}

export function getV1OriginQueryOptions(options: Parameters<typeof client.v1.origin.get>[0]) {
  return {
    queryKey: getV1OriginQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Origin<
  TData = Extract<Awaited<ReturnType<typeof client.v1.origin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.origin.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.origin.get>>, { error: null }>['data'],
          ReturnType<typeof getV1OriginQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OriginQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin.get({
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

export function getPutV1OriginMutationKey() {
  return ['v1', '/v1/origin', 'PUT'] as const
}

export function getPutV1OriginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin.put>[0]
      options?: Parameters<typeof client.v1.origin.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OriginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1Origin<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.origin.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.origin.put>[0]
            options?: Parameters<typeof client.v1.origin.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1OriginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OriginAddressesQueryKey(
  options: Parameters<typeof client.v1.origin.addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/addresses', keyArgs] as const
}

export function getV1OriginAddressesQueryOptions(
  options: Parameters<typeof client.v1.origin.addresses.get>[0],
) {
  return {
    queryKey: getV1OriginAddressesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin.addresses.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OriginAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.addresses.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.addresses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.addresses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OriginAddressesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OriginAddressesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin.addresses.get({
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

export function getV1OriginAllQueryKey() {
  return ['v1', '/v1/origin/all'] as const
}

export function getV1OriginAllQueryOptions(
  options?: Parameters<typeof client.v1.origin.all.get>[0],
) {
  return {
    queryKey: getV1OriginAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OriginAll<
  TData = Extract<Awaited<ReturnType<typeof client.v1.origin.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.origin.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.origin.all.get>>, { error: null }>['data'],
          ReturnType<typeof getV1OriginAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.origin.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OriginAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin.all.get({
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

export function getV1OriginClientAnalysisQueryKey(
  options: Parameters<typeof client.v1.origin.client.analysis.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/client/analysis', keyArgs] as const
}

export function getV1OriginClientAnalysisQueryOptions(
  options: Parameters<typeof client.v1.origin.client.analysis.get>[0],
) {
  return {
    queryKey: getV1OriginClientAnalysisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin.client.analysis.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OriginClientAnalysis<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.client.analysis.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OriginClientAnalysisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.client.analysis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OriginClientAnalysisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin.client.analysis.get({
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

export function getV1OriginCookiesQueryKey(
  options: Parameters<typeof client.v1.origin.cookies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/cookies', keyArgs] as const
}

export function getV1OriginCookiesQueryOptions(
  options: Parameters<typeof client.v1.origin.cookies.get>[0],
) {
  return {
    queryKey: getV1OriginCookiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin.cookies.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OriginCookies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.cookies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.cookies.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.cookies.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.cookies.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OriginCookiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.cookies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OriginCookiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin.cookies.get({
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

export function getV1OriginScriptsQueryKey(
  options: Parameters<typeof client.v1.origin.scripts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/scripts', keyArgs] as const
}

export function getV1OriginScriptsQueryOptions(
  options: Parameters<typeof client.v1.origin.scripts.get>[0],
) {
  return {
    queryKey: getV1OriginScriptsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin.scripts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OriginScripts<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.scripts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.scripts.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.scripts.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.scripts.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OriginScriptsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.scripts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OriginScriptsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin.scripts.get({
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

export function getPostV1OriginStatusMutationKey() {
  return ['v1', '/v1/origin/status', 'POST'] as const
}

export function getPostV1OriginStatusMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin.status.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin.status.post>[0]
      options: Parameters<typeof client.v1.origin.status.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OriginStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin.status.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OriginStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.status.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.status.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.origin.status.post>[0]
            options: Parameters<typeof client.v1.origin.status.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OriginStatusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OriginStatusDetailStatusIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.origin.status.detail>[0]>,
) {
  return ['v1', '/v1/origin/status/detail/{status_id}', toValue(params)] as const
}

export function getV1OriginStatusDetailStatusIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.origin.status.detail>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.origin.status.detail>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1OriginStatusDetailStatusIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin.status
        .detail(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1OriginStatusDetailStatusId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.origin.status.detail>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.origin.status.detail>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OriginStatusDetailStatusIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.origin.status.detail>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1OriginStatusDetailStatusIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin.status
          .detail(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1OriginStatusDetailsQueryKey() {
  return ['v1', '/v1/origin/status/details'] as const
}

export function getV1OriginStatusDetailsQueryOptions(
  options?: Parameters<typeof client.v1.origin.status.details.get>[0],
) {
  return {
    queryKey: getV1OriginStatusDetailsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin.status.details.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OriginStatusDetails<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.status.details.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin.status.details.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.status.details.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.status.details.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OriginStatusDetailsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.origin.status.details.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OriginStatusDetailsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin.status.details.get({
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

export function getV1OriginTrafficAnalysisQueryKey(
  options: Parameters<typeof client.v1.origin.traffic.analysis.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/origin/traffic/analysis', keyArgs] as const
}

export function getV1OriginTrafficAnalysisQueryOptions(
  options: Parameters<typeof client.v1.origin.traffic.analysis.get>[0],
) {
  return {
    queryKey: getV1OriginTrafficAnalysisQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin.traffic.analysis.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OriginTrafficAnalysis<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.origin.traffic.analysis.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OriginTrafficAnalysisQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.origin.traffic.analysis.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OriginTrafficAnalysisQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin.traffic.analysis.get({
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

export function getPostV1OriginTokenMutationKey() {
  return ['v1', '/v1/origin_token', 'POST'] as const
}

export function getPostV1OriginTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin_token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.post>[0]
      options?: Parameters<typeof client.v1.origin_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OriginTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OriginToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.origin_token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.origin_token.post>[0]
            options?: Parameters<typeof client.v1.origin_token.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OriginTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1OriginTokenMutationKey() {
  return ['v1', '/v1/origin_token', 'DELETE'] as const
}

export function getDeleteV1OriginTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin_token.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.delete>[0]
      options?: Parameters<typeof client.v1.origin_token.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1OriginTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1OriginToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin_token.delete>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.origin_token.delete>[0]
            options?: Parameters<typeof client.v1.origin_token.delete>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1OriginTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1OriginTokenAllQueryKey() {
  return ['v1', '/v1/origin_token/all'] as const
}

export function getV1OriginTokenAllQueryOptions(
  options?: Parameters<typeof client.v1.origin_token.all.get>[0],
) {
  return {
    queryKey: getV1OriginTokenAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.origin_token.all.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1OriginTokenAll<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.origin_token.all.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.all.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin_token.all.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.origin_token.all.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1OriginTokenAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.origin_token.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1OriginTokenAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.origin_token.all.get({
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

export function getPutV1OriginTokenDisableMutationKey() {
  return ['v1', '/v1/origin_token/disable', 'PUT'] as const
}

export function getPutV1OriginTokenDisableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.disable.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.origin_token.disable.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.disable.put>[0]
      options?: Parameters<typeof client.v1.origin_token.disable.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OriginTokenDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.disable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OriginTokenDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.disable.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin_token.disable.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.origin_token.disable.put>[0]
            options?: Parameters<typeof client.v1.origin_token.disable.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1OriginTokenDisableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1OriginTokenEnableMutationKey() {
  return ['v1', '/v1/origin_token/enable', 'PUT'] as const
}

export function getPutV1OriginTokenEnableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.enable.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin_token.enable.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.enable.put>[0]
      options?: Parameters<typeof client.v1.origin_token.enable.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1OriginTokenEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.enable.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1OriginTokenEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.enable.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin_token.enable.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.origin_token.enable.put>[0]
            options?: Parameters<typeof client.v1.origin_token.enable.put>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1OriginTokenEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1OriginTokenNewMutationKey() {
  return ['v1', '/v1/origin_token/new', 'POST'] as const
}

export function getPostV1OriginTokenNewMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.origin_token.new.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.origin_token.new.post>[0]
      options?: Parameters<typeof client.v1.origin_token.new.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1OriginTokenNewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.origin_token.new.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1OriginTokenNew<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.origin_token.new.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.origin_token.new.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.origin_token.new.post>[0]
            options?: Parameters<typeof client.v1.origin_token.new.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1OriginTokenNewMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1SourceIpQueryKey() {
  return ['v1', '/v1/source/ip'] as const
}

export function getV1SourceIpQueryOptions(options?: Parameters<typeof client.v1.source.ip.get>[0]) {
  return {
    queryKey: getV1SourceIpQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.source.ip.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1SourceIp<
  TData = Extract<Awaited<ReturnType<typeof client.v1.source.ip.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.source.ip.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.source.ip.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.source.ip.get>>, { error: null }>['data'],
          ReturnType<typeof getV1SourceIpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.source.ip.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1SourceIpQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.source.ip.get({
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

export function getV1SourceIpSourceQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.source.ip>[0]>,
) {
  return ['v1', '/v1/source/ip/{source}', toValue(params)] as const
}

export function getV1SourceIpSourceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.source.ip>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.source.ip>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SourceIpSourceQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.source
        .ip(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SourceIpSource<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.source.ip>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.source.ip>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SourceIpSourceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.source.ip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SourceIpSourceQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.source
          .ip(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1SourceIpSourceRangeTimeRangeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.source.ip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.source.ip>['range']>[0]>,
) {
  return [
    'v1',
    '/v1/source/ip/{source}/range/{time_range}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1SourceIpSourceRangeTimeRangeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.source.ip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.source.ip>['range']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1SourceIpSourceRangeTimeRangeQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.source
        .ip(toValue(params))
        .range(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1SourceIpSourceRangeTimeRange<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.source.ip>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.source.ip>['range']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1SourceIpSourceRangeTimeRangeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.source.ip>['range']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1SourceIpSourceRangeTimeRangeQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.source
          .ip(toValue(params))
          .range(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1TokenQueryKey() {
  return ['v1', '/v1/token'] as const
}

export function getV1TokenQueryOptions(options?: Parameters<typeof client.v1.token.get>[0]) {
  return {
    queryKey: getV1TokenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Token<
  TData = Extract<Awaited<ReturnType<typeof client.v1.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.token.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.token.get>>, { error: null }>['data'],
          ReturnType<typeof getV1TokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TokenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.token.get({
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

export function getV1TokenActivityQueryKey(
  options?: Parameters<typeof client.v1.token.activity.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/token/activity', keyArgs] as const
}

export function getV1TokenActivityQueryOptions(
  options?: Parameters<typeof client.v1.token.activity.get>[0],
) {
  return {
    queryKey: getV1TokenActivityQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.token.activity.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1TokenActivity<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.token.activity.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.token.activity.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.token.activity.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.token.activity.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TokenActivityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.token.activity.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1TokenActivityQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.token.activity.get({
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

export function getPostV1UaMutationKey() {
  return ['v1', '/v1/ua', 'POST'] as const
}

export function getPostV1UaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ua.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ua.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ua.post>[0]
      options?: Parameters<typeof client.v1.ua.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ua.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Ua<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ua.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.ua.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.ua.post>[0]
            options?: Parameters<typeof client.v1.ua.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UaCsvMutationKey() {
  return ['v1', '/v1/ua/csv', 'POST'] as const
}

export function getPostV1UaCsvMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ua.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.ua.csv.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.ua.csv.post>[0]
      options?: Parameters<typeof client.v1.ua.csv.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UaCsvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.ua.csv.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UaCsv<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.ua.csv.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.ua.csv.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.ua.csv.post>[0]
            options?: Parameters<typeof client.v1.ua.csv.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UaCsvMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1UaDeviceCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.device>[0]>,
) {
  return ['v1', '/v1/ua/device/{code}', toValue(params)] as const
}

export function getV1UaDeviceCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.device>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.ua.device>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UaDeviceCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ua
        .device(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UaDeviceCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.device>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.device>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UaDeviceCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.device>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UaDeviceCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ua
          .device(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UaFamilyCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.family>[0]>,
) {
  return ['v1', '/v1/ua/family/{code}', toValue(params)] as const
}

export function getV1UaFamilyCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.family>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.ua.family>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UaFamilyCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ua
        .family(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UaFamilyCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.family>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.family>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UaFamilyCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.family>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UaFamilyCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ua
          .family(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UaOsCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.os>[0]>,
) {
  return ['v1', '/v1/ua/os/{code}', toValue(params)] as const
}

export function getV1UaOsCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.os>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.ua.os>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UaOsCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ua
        .os(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UaOsCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.os>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.os>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UaOsCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.os>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UaOsCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ua
          .os(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UaTypeCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.type>[0]>,
) {
  return ['v1', '/v1/ua/type/{code}', toValue(params)] as const
}

export function getV1UaTypeCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.type>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.ua.type>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UaTypeCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ua
        .type(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UaTypeCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.type>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.type>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UaTypeCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.type>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UaTypeCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ua
          .type(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UaVendorCodeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.vendor>[0]>,
) {
  return ['v1', '/v1/ua/vendor/{code}', toValue(params)] as const
}

export function getV1UaVendorCodeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.vendor>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.ua.vendor>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UaVendorCodeQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.ua
        .vendor(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UaVendorCode<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua.vendor>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua.vendor>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UaVendorCodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua.vendor>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UaVendorCodeQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.ua
          .vendor(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1UaUserAgentUrlencodedQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua>[0]>,
) {
  return ['v1', '/v1/ua/{user_agent_urlencoded}', toValue(params)] as const
}

export function getV1UaUserAgentUrlencodedQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.ua>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1UaUserAgentUrlencodedQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .ua(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1UaUserAgentUrlencoded<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.ua>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.ua>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1UaUserAgentUrlencodedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.ua>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1UaUserAgentUrlencodedQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .ua(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
