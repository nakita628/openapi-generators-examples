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

export function getMarketingKey() {
  return ['marketing'] as const
}

export function getMarketingEmails202609QueryKey(
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09', keyArgs] as const
}

export function getMarketingEmails202609QueryOptions(
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['get']>[0],
) {
  return {
    queryKey: getMarketingEmails202609QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.emails['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingEmails202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingEmails202609QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.marketing.emails)['2026-09']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarketingEmails202609QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.emails['2026-09'].get({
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

export function getPostMarketingEmails202609MutationKey() {
  return ['marketing', '/marketing/emails/2026-09', 'POST'] as const
}

export function getPostMarketingEmails202609MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[0]
      options?: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingEmails202609MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingEmails202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[0]
            options?: Parameters<(typeof client.marketing.emails)['2026-09']['post']>[1]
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
  const mutationDefaults = getPostMarketingEmails202609MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarketingEmails202609AbTestCreateVariationMutationKey() {
  return ['marketing', '/marketing/emails/2026-09/ab-test/create-variation', 'POST'] as const
}

export function getPostMarketingEmails202609AbTestCreateVariationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
      >[0]
      options?: Parameters<
        (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingEmails202609AbTestCreateVariationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09']['ab-test'][
        'create-variation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingEmails202609AbTestCreateVariation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
            >[0]
            options?: Parameters<
              (typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']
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
  const mutationDefaults = getPostMarketingEmails202609AbTestCreateVariationMutationOptions<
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

export function getPostMarketingEmails202609CloneMutationKey() {
  return ['marketing', '/marketing/emails/2026-09/clone', 'POST'] as const
}

export function getPostMarketingEmails202609CloneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['clone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[0]
      options?: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingEmails202609CloneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'].clone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingEmails202609Clone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['clone']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[0]
            options?: Parameters<(typeof client.marketing.emails)['2026-09']['clone']['post']>[1]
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
  const mutationDefaults = getPostMarketingEmails202609CloneMutationOptions<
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

export function getMarketingEmails202609StatisticsHistogramQueryKey(
  options?: Parameters<
    (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/statistics/histogram', keyArgs] as const
}

export function getMarketingEmails202609StatisticsHistogramQueryOptions(
  options?: Parameters<
    (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
  >[0],
) {
  return {
    queryKey: getMarketingEmails202609StatisticsHistogramQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.emails['2026-09'].statistics.histogram.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingEmails202609StatisticsHistogram<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingEmails202609StatisticsHistogramQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarketingEmails202609StatisticsHistogramQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.emails['2026-09'].statistics.histogram.get({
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

export function getMarketingEmails202609StatisticsListQueryKey(
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/statistics/list', keyArgs] as const
}

export function getMarketingEmails202609StatisticsListQueryOptions(
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>[0],
) {
  return {
    queryKey: getMarketingEmails202609StatisticsListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.emails['2026-09'].statistics.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingEmails202609StatisticsList<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingEmails202609StatisticsListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.marketing.emails)['2026-09']['statistics']['list']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getMarketingEmails202609StatisticsListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.emails['2026-09'].statistics.list.get({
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

export function getMarketingEmails202609EmailIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/{emailId}', toValue(params), keyArgs] as const
}

export function getMarketingEmails202609EmailIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>[0],
) {
  return {
    queryKey: computed(() => getMarketingEmails202609EmailIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.emails['2026-09'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingEmails202609EmailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingEmails202609EmailIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMarketingEmails202609EmailIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.emails['2026-09'](toValue(params)).get({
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

export function getDeleteMarketingEmails202609EmailIdMutationKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}', 'DELETE'] as const
}

export function getDeleteMarketingEmails202609EmailIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteMarketingEmails202609EmailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteMarketingEmails202609EmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']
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
  const mutationDefaults = getDeleteMarketingEmails202609EmailIdMutationOptions<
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

export function getPatchMarketingEmails202609EmailIdMutationKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}', 'PATCH'] as const
}

export function getPatchMarketingEmails202609EmailIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>[0]
      options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingEmails202609EmailIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'](toValue(params)).patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchMarketingEmails202609EmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']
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
  const mutationDefaults = getPatchMarketingEmails202609EmailIdMutationOptions<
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

export function getMarketingEmails202609EmailIdAbTestGetVariationQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/ab-test/get-variation',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketingEmails202609EmailIdAbTestGetVariationQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketingEmails202609EmailIdAbTestGetVariationQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.emails['2026-09'](toValue(params))['ab-test'][
        'get-variation'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingEmails202609EmailIdAbTestGetVariation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.marketing.emails)['2026-09']
                >['ab-test']['get-variation']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.marketing.emails)['2026-09']
                >['ab-test']['get-variation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingEmails202609EmailIdAbTestGetVariationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketingEmails202609EmailIdAbTestGetVariationQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.emails['2026-09'](toValue(params))[
          'ab-test'
        ]['get-variation'].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketingEmails202609EmailIdDraftQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
) {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/draft', toValue(params)] as const
}

export function getMarketingEmails202609EmailIdDraftQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>[0],
) {
  return {
    queryKey: computed(() => getMarketingEmails202609EmailIdDraftQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.emails['2026-09'](toValue(params)).draft.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingEmails202609EmailIdDraft<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingEmails202609EmailIdDraftQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getMarketingEmails202609EmailIdDraftQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.emails['2026-09'](toValue(params)).draft.get(
          { ...clientOptions, fetch: { ...clientOptions?.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchMarketingEmails202609EmailIdDraftMutationKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/draft', 'PATCH'] as const
}

export function getPatchMarketingEmails202609EmailIdDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']>[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchMarketingEmails202609EmailIdDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'](toValue(params)).draft.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchMarketingEmails202609EmailIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']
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
  const mutationDefaults = getPatchMarketingEmails202609EmailIdDraftMutationOptions<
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

export function getPostMarketingEmails202609EmailIdDraftResetMutationKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/draft/reset', 'POST'] as const
}

export function getPostMarketingEmails202609EmailIdDraftResetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingEmails202609EmailIdDraftResetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'](
        toValue(params),
      ).draft.reset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingEmails202609EmailIdDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']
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
  const mutationDefaults = getPostMarketingEmails202609EmailIdDraftResetMutationOptions<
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

export function getPostMarketingEmails202609EmailIdPublishMutationKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/publish', 'POST'] as const
}

export function getPostMarketingEmails202609EmailIdPublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingEmails202609EmailIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'](
        toValue(params),
      ).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingEmails202609EmailIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']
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
  const mutationDefaults = getPostMarketingEmails202609EmailIdPublishMutationOptions<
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

export function getMarketingEmails202609EmailIdRevisionsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/revisions',
    toValue(params),
    keyArgs,
  ] as const
}

export function getMarketingEmails202609EmailIdRevisionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getMarketingEmails202609EmailIdRevisionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.emails['2026-09'](
        toValue(params),
      ).revisions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingEmails202609EmailIdRevisions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingEmails202609EmailIdRevisionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketingEmails202609EmailIdRevisionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.emails['2026-09'](
          toValue(params),
        ).revisions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getMarketingEmails202609EmailIdRevisionsRevisionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0]
  >,
) {
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/revisions/{revisionId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getMarketingEmails202609EmailIdRevisionsRevisionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getMarketingEmails202609EmailIdRevisionsRevisionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.marketing.emails['2026-09'](toValue(params))
        .revisions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useMarketingEmails202609EmailIdRevisionsRevisionId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getMarketingEmails202609EmailIdRevisionsRevisionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getMarketingEmails202609EmailIdRevisionsRevisionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.marketing.emails['2026-09'](toValue(params))
          .revisions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreMutationKey() {
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/revisions/{revisionId}/restore',
    'POST',
  ] as const
}

export function getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'](toValue(params))
        .revisions(toValue(params2))
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingEmails202609EmailIdRevisionsRevisionIdRestore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
                >['restore']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
              >['restore']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
              >['restore']['post']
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
  const mutationDefaults =
    getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftMutationKey() {
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/revisions/{revisionId}/restore-to-draft',
    'POST',
  ] as const
}

export function getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
          >['restore-to-draft']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore-to-draft']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore-to-draft']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'](toValue(params))
        .revisions(toValue(params2))
        ['restore-to-draft'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraft<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
        >['restore-to-draft']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
                >['restore-to-draft']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
              >['restore-to-draft']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
              >['restore-to-draft']['post']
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
  const mutationDefaults =
    getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostMarketingEmails202609EmailIdUnpublishMutationKey() {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/unpublish', 'POST'] as const
}

export function getPostMarketingEmails202609EmailIdUnpublishMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMarketingEmails202609EmailIdUnpublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.marketing.emails['2026-09'](
        toValue(params),
      ).unpublish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMarketingEmails202609EmailIdUnpublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.marketing.emails)['2026-09']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']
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
  const mutationDefaults = getPostMarketingEmails202609EmailIdUnpublishMutationOptions<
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
