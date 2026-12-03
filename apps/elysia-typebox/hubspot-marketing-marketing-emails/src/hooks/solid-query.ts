import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function getMarketingEmails202609QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.marketing.emails)['2026-09']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingEmails202609QueryKey>
  >({
    queryKey: getMarketingEmails202609QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.emails['2026-09'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingEmails202609<
  TData = Extract<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketingEmails202609QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.marketing.emails)['2026-09']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMarketingEmails202609QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostMarketingEmails202609<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMarketingEmails202609MutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMarketingEmails202609AbTestCreateVariation<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.marketing.emails)['2026-09']['ab-test']['create-variation']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMarketingEmails202609AbTestCreateVariationMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostMarketingEmails202609Clone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['clone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMarketingEmails202609CloneMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMarketingEmails202609StatisticsHistogramQueryKey(
  options?: Parameters<
    (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/statistics/histogram', keyArgs] as const
}

export function getMarketingEmails202609StatisticsHistogramQueryOptions<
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
  options?: Parameters<
    (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingEmails202609StatisticsHistogramQueryKey>
  >({
    queryKey: getMarketingEmails202609StatisticsHistogramQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.emails['2026-09'].statistics.histogram.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingEmails202609StatisticsHistogram<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getMarketingEmails202609StatisticsHistogramQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.marketing.emails)['2026-09']['statistics']['histogram']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketingEmails202609StatisticsHistogramQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMarketingEmails202609StatisticsListQueryKey(
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/statistics/list', keyArgs] as const
}

export function getMarketingEmails202609StatisticsListQueryOptions<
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
  options?: Parameters<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingEmails202609StatisticsListQueryKey>
  >({
    queryKey: getMarketingEmails202609StatisticsListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.emails['2026-09'].statistics.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingEmails202609StatisticsList<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.marketing.emails)['2026-09']['statistics']['list']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketingEmails202609StatisticsListQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.marketing.emails)['2026-09']['statistics']['list']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketingEmails202609StatisticsListQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getMarketingEmails202609EmailIdQueryKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/{emailId}', params, keyArgs] as const
}

export function getMarketingEmails202609EmailIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingEmails202609EmailIdQueryKey>
  >({
    queryKey: getMarketingEmails202609EmailIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.emails['2026-09'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingEmails202609EmailId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketingEmails202609EmailIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketingEmails202609EmailIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.marketing.emails)['2026-09']>[0]) {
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
      const { data, error } = await client.marketing.emails['2026-09'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteMarketingEmails202609EmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteMarketingEmails202609EmailIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.marketing.emails)['2026-09']>[0]) {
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
      const { data, error } = await client.marketing.emails['2026-09'](params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchMarketingEmails202609EmailId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMarketingEmails202609EmailIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMarketingEmails202609EmailIdAbTestGetVariationQueryKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/ab-test/get-variation',
    params,
    keyArgs,
  ] as const
}

export function getMarketingEmails202609EmailIdAbTestGetVariationQueryOptions<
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
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingEmails202609EmailIdAbTestGetVariationQueryKey>
  >({
    queryKey: getMarketingEmails202609EmailIdAbTestGetVariationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.emails['2026-09'](params)['ab-test'][
        'get-variation'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingEmails202609EmailIdAbTestGetVariation<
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
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getMarketingEmails202609EmailIdAbTestGetVariationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing.emails)['2026-09']>['ab-test']['get-variation']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketingEmails202609EmailIdAbTestGetVariationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMarketingEmails202609EmailIdDraftQueryKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
) {
  return ['marketing', '/marketing/emails/2026-09/{emailId}/draft', params] as const
}

export function getMarketingEmails202609EmailIdDraftQueryOptions<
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
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingEmails202609EmailIdDraftQueryKey>
  >({
    queryKey: getMarketingEmails202609EmailIdDraftQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.emails['2026-09'](params).draft.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingEmails202609EmailIdDraft<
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
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getMarketingEmails202609EmailIdDraftQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketingEmails202609EmailIdDraftQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.marketing.emails)['2026-09']>[0]) {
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
      const { data, error } = await client.marketing.emails['2026-09'](params).draft.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPatchMarketingEmails202609EmailIdDraft<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchMarketingEmails202609EmailIdDraftMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.marketing.emails)['2026-09']>[0]) {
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
      const { data, error } = await client.marketing.emails['2026-09'](params).draft.reset.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostMarketingEmails202609EmailIdDraftReset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['draft']['reset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMarketingEmails202609EmailIdDraftResetMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.marketing.emails)['2026-09']>[0]) {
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
      const { data, error } = await client.marketing.emails['2026-09'](params).publish.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostMarketingEmails202609EmailIdPublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['publish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMarketingEmails202609EmailIdPublishMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getMarketingEmails202609EmailIdRevisionsQueryKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['marketing', '/marketing/emails/2026-09/{emailId}/revisions', params, keyArgs] as const
}

export function getMarketingEmails202609EmailIdRevisionsQueryOptions<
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
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingEmails202609EmailIdRevisionsQueryKey>
  >({
    queryKey: getMarketingEmails202609EmailIdRevisionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.emails['2026-09'](params).revisions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingEmails202609EmailIdRevisions<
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
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getMarketingEmails202609EmailIdRevisionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketingEmails202609EmailIdRevisionsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getMarketingEmails202609EmailIdRevisionsRevisionIdQueryKey(
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0],
) {
  return [
    'marketing',
    '/marketing/emails/2026-09/{emailId}/revisions/{revisionId}',
    params,
    params2,
  ] as const
}

export function getMarketingEmails202609EmailIdRevisionsRevisionIdQueryOptions<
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
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMarketingEmails202609EmailIdRevisionsRevisionIdQueryKey>
  >({
    queryKey: getMarketingEmails202609EmailIdRevisionsRevisionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.marketing.emails['2026-09'](params)
        .revisions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createMarketingEmails202609EmailIdRevisionsRevisionId<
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
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getMarketingEmails202609EmailIdRevisionsRevisionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getMarketingEmails202609EmailIdRevisionsRevisionIdQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0],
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
      const { data, error } = await client.marketing.emails['2026-09'](params)
        .revisions(params2)
        .restore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMarketingEmails202609EmailIdRevisionsRevisionIdRestore<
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
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
  params: Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: Parameters<ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']>[0],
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
      const { data, error } = await client.marketing.emails['2026-09'](params)
        .revisions(params2)
        ['restore-to-draft'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraft<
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
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  params2: () => Parameters<
    ReturnType<(typeof client.marketing.emails)['2026-09']>['revisions']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostMarketingEmails202609EmailIdRevisionsRevisionIdRestoreToDraftMutationOptions<
        TError,
        TOnMutateResult
      >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<(typeof client.marketing.emails)['2026-09']>[0]) {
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
      const { data, error } = await client.marketing.emails['2026-09'](params).unpublish.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostMarketingEmails202609EmailIdUnpublish<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.marketing.emails)['2026-09']>['unpublish']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.marketing.emails)['2026-09']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMarketingEmails202609EmailIdUnpublishMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
