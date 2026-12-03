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

export function getPostV1InstallAttributionMutationKey() {
  return ['v1', '/v1/installAttribution', 'POST'] as const
}

export function getPostV1InstallAttributionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.installAttribution.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.installAttribution.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.installAttribution.post>[0]
      options?: Parameters<typeof client.v1.installAttribution.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1InstallAttributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.installAttribution.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1InstallAttribution<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.installAttribution.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.installAttribution.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.installAttribution.post>[0]
            options?: Parameters<typeof client.v1.installAttribution.post>[1]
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
  const mutationDefaults = getPostV1InstallAttributionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ManagedShortLinksCreateMutationKey() {
  return ['v1', '/v1/managedShortLinks:create', 'POST'] as const
}

export function getPostV1ManagedShortLinksCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['managedShortLinks:create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['managedShortLinks:create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['managedShortLinks:create']['post']>[0]
      options?: Parameters<(typeof client.v1)['managedShortLinks:create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ManagedShortLinksCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['managedShortLinks:create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ManagedShortLinksCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['managedShortLinks:create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['managedShortLinks:create']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['managedShortLinks:create']['post']>[0]
            options?: Parameters<(typeof client.v1)['managedShortLinks:create']['post']>[1]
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
  const mutationDefaults = getPostV1ManagedShortLinksCreateMutationOptions<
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

export function getPostV1ReopenAttributionMutationKey() {
  return ['v1', '/v1/reopenAttribution', 'POST'] as const
}

export function getPostV1ReopenAttributionMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reopenAttribution.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.reopenAttribution.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.reopenAttribution.post>[0]
      options?: Parameters<typeof client.v1.reopenAttribution.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ReopenAttributionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.reopenAttribution.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ReopenAttribution<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.reopenAttribution.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.reopenAttribution.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.reopenAttribution.post>[0]
            options?: Parameters<typeof client.v1.reopenAttribution.post>[1]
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
  const mutationDefaults = getPostV1ReopenAttributionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1ShortLinksMutationKey() {
  return ['v1', '/v1/shortLinks', 'POST'] as const
}

export function getPostV1ShortLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shortLinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.shortLinks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.shortLinks.post>[0]
      options?: Parameters<typeof client.v1.shortLinks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ShortLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.shortLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ShortLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shortLinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.shortLinks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.shortLinks.post>[0]
            options?: Parameters<typeof client.v1.shortLinks.post>[1]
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
  const mutationDefaults = getPostV1ShortLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DynamicLinkLinkStatsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['linkStats']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{dynamicLink}/linkStats', toValue(params), keyArgs] as const
}

export function getV1DynamicLinkLinkStatsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['linkStats']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DynamicLinkLinkStatsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .linkStats.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DynamicLinkLinkStats<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['linkStats']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['linkStats']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['linkStats']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['linkStats']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DynamicLinkLinkStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['linkStats']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DynamicLinkLinkStatsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .linkStats.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
