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

export function getV1EmailConfigurationSetsQueryKey(
  options?: Parameters<(typeof client.v1.email)['configuration-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/configuration-sets', keyArgs] as const
}

export function getV1EmailConfigurationSetsQueryOptions(
  options?: Parameters<(typeof client.v1.email)['configuration-sets']['get']>[0],
) {
  return {
    queryKey: getV1EmailConfigurationSetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['configuration-sets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailConfigurationSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailConfigurationSetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.email)['configuration-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailConfigurationSetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['configuration-sets'].get({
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

export function getPostV1EmailConfigurationSetsMutationKey() {
  return ['v1', '/v1/email/configuration-sets', 'POST'] as const
}

export function getPostV1EmailConfigurationSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[0]
      options?: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailConfigurationSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['configuration-sets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['configuration-sets']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[0]
            options?: Parameters<(typeof client.v1.email)['configuration-sets']['post']>[1]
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
  const mutationDefaults = getPostV1EmailConfigurationSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
) {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    toValue(params),
  ] as const
}

export function getV1EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: Parameters<
    ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['configuration-sets'](toValue(params))[
        'event-destinations'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1.email)['configuration-sets']
                >['event-destinations']['get']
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
                  (typeof client.v1.email)['configuration-sets']
                >['event-destinations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['configuration-sets'](toValue(params))[
          'event-destinations'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1EmailConfigurationSetsConfigurationSetNameEventDestinationsMutationKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    'POST',
  ] as const
}

export function getPostV1EmailConfigurationSetsConfigurationSetNameEventDestinationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailConfigurationSetsConfigurationSetNameEventDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['configuration-sets'](toValue(params))[
        'event-destinations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1.email)['configuration-sets']
                >['event-destinations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v1.email)['configuration-sets']
              >['event-destinations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v1.email)['configuration-sets']
              >['event-destinations']['post']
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
    getPostV1EmailConfigurationSetsConfigurationSetNameEventDestinationsMutationOptions<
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

export function getV1EmailDedicatedIpPoolsQueryKey(
  options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/dedicated-ip-pools', keyArgs] as const
}

export function getV1EmailDedicatedIpPoolsQueryOptions(
  options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['get']>[0],
) {
  return {
    queryKey: getV1EmailDedicatedIpPoolsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['dedicated-ip-pools'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailDedicatedIpPools<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailDedicatedIpPoolsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailDedicatedIpPoolsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['dedicated-ip-pools'].get({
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

export function getPostV1EmailDedicatedIpPoolsMutationKey() {
  return ['v1', '/v1/email/dedicated-ip-pools', 'POST'] as const
}

export function getPostV1EmailDedicatedIpPoolsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[0]
      options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailDedicatedIpPoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['dedicated-ip-pools'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailDedicatedIpPools<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[0]
            options?: Parameters<(typeof client.v1.email)['dedicated-ip-pools']['post']>[1]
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
  const mutationDefaults = getPostV1EmailDedicatedIpPoolsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1EmailDeliverabilityDashboardTestMutationKey() {
  return ['v1', '/v1/email/deliverability-dashboard/test', 'POST'] as const
}

export function getPostV1EmailDeliverabilityDashboardTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>[0]
      options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailDeliverabilityDashboardTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['deliverability-dashboard'].test.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailDeliverabilityDashboardTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>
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
              ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client.v1.email)['deliverability-dashboard']['test']['post']
            >[0]
            options?: Parameters<
              (typeof client.v1.email)['deliverability-dashboard']['test']['post']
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
  const mutationDefaults = getPostV1EmailDeliverabilityDashboardTestMutationOptions<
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

export function getV1EmailIdentitiesQueryKey(
  options?: Parameters<typeof client.v1.email.identities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/identities', keyArgs] as const
}

export function getV1EmailIdentitiesQueryOptions(
  options?: Parameters<typeof client.v1.email.identities.get>[0],
) {
  return {
    queryKey: getV1EmailIdentitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email.identities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailIdentities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.email.identities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.email.identities.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.email.identities.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailIdentitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.email.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailIdentitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email.identities.get({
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

export function getPostV1EmailIdentitiesMutationKey() {
  return ['v1', '/v1/email/identities', 'POST'] as const
}

export function getPostV1EmailIdentitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.identities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.email.identities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.email.identities.post>[0]
      options?: Parameters<typeof client.v1.email.identities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email.identities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.identities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.email.identities.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.email.identities.post>[0]
            options?: Parameters<typeof client.v1.email.identities.post>[1]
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
  const mutationDefaults = getPostV1EmailIdentitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1EmailConfigurationSetsConfigurationSetNameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
) {
  return ['v1', '/v1/email/configuration-sets/{ConfigurationSetName}', toValue(params)] as const
}

export function getV1EmailConfigurationSetsConfigurationSetNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EmailConfigurationSetsConfigurationSetNameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['configuration-sets'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailConfigurationSetsConfigurationSetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailConfigurationSetsConfigurationSetNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EmailConfigurationSetsConfigurationSetNameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['configuration-sets'](toValue(params)).get({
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

export function getDeleteV1EmailConfigurationSetsConfigurationSetNameMutationKey() {
  return ['v1', '/v1/email/configuration-sets/{ConfigurationSetName}', 'DELETE'] as const
}

export function getDeleteV1EmailConfigurationSetsConfigurationSetNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EmailConfigurationSetsConfigurationSetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['configuration-sets'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EmailConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['delete']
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
  const mutationDefaults = getDeleteV1EmailConfigurationSetsConfigurationSetNameMutationOptions<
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

export function getPutV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'PUT',
  ] as const
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['configuration-sets'](toValue(params))
        ['event-destinations'](toValue(params2))
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
                >['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
              >['put']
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
    getPutV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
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

export function getDeleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'DELETE',
  ] as const
}

export function getDeleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['configuration-sets'](toValue(params))
        ['event-destinations'](toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
                >['delete']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v1.email)['configuration-sets']>['event-destinations']
              >['delete']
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
    getDeleteV1EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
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

export function getDeleteV1EmailDedicatedIpPoolsPoolNameMutationKey() {
  return ['v1', '/v1/email/dedicated-ip-pools/{PoolName}', 'DELETE'] as const
}

export function getDeleteV1EmailDedicatedIpPoolsPoolNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['dedicated-ip-pools']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EmailDedicatedIpPoolsPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['dedicated-ip-pools'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EmailDedicatedIpPoolsPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['dedicated-ip-pools']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['dedicated-ip-pools']>['delete']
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
  const mutationDefaults = getDeleteV1EmailDedicatedIpPoolsPoolNameMutationOptions<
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

export function getV1EmailIdentitiesEmailIdentityQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>,
) {
  return ['v1', '/v1/email/identities/{EmailIdentity}', toValue(params)] as const
}

export function getV1EmailIdentitiesEmailIdentityQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.email.identities>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EmailIdentitiesEmailIdentityQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email
        .identities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailIdentitiesEmailIdentity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailIdentitiesEmailIdentityQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.email.identities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EmailIdentitiesEmailIdentityQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email
          .identities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1EmailIdentitiesEmailIdentityMutationKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}', 'DELETE'] as const
}

export function getDeleteV1EmailIdentitiesEmailIdentityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EmailIdentitiesEmailIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email
        .identities(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EmailIdentitiesEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.email.identities>['delete']>[1]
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
  const mutationDefaults = getDeleteV1EmailIdentitiesEmailIdentityMutationOptions<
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

export function getV1EmailAccountQueryKey() {
  return ['v1', '/v1/email/account'] as const
}

export function getV1EmailAccountQueryOptions(
  options?: Parameters<typeof client.v1.email.account.get>[0],
) {
  return {
    queryKey: getV1EmailAccountQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailAccount<
  TData = Extract<Awaited<ReturnType<typeof client.v1.email.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.email.account.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.email.account.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EmailAccountQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.email.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailAccountQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email.account.get({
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

export function getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryKey(
  options: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    keyArgs,
  ] as const
}

export function getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryOptions(
  options: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0],
) {
  return {
    queryKey: getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['deliverability-dashboard'][
        'blacklist-report#BlacklistItemNames'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey:
        getV1EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['deliverability-dashboard'][
          'blacklist-report#BlacklistItemNames'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1EmailDedicatedIpsIPQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['dedicated-ips']>[0]>,
) {
  return ['v1', '/v1/email/dedicated-ips/{IP}', toValue(params)] as const
}

export function getV1EmailDedicatedIpsIPQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['dedicated-ips']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1EmailDedicatedIpsIPQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['dedicated-ips'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailDedicatedIpsIP<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['dedicated-ips']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailDedicatedIpsIPQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1EmailDedicatedIpsIPQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['dedicated-ips'](toValue(params)).get({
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

export function getV1EmailDedicatedIpsQueryKey(
  options?: Parameters<(typeof client.v1.email)['dedicated-ips']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/dedicated-ips', keyArgs] as const
}

export function getV1EmailDedicatedIpsQueryOptions(
  options?: Parameters<(typeof client.v1.email)['dedicated-ips']['get']>[0],
) {
  return {
    queryKey: getV1EmailDedicatedIpsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['dedicated-ips'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailDedicatedIps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['dedicated-ips']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailDedicatedIpsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.email)['dedicated-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailDedicatedIpsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['dedicated-ips'].get({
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

export function getV1EmailDeliverabilityDashboardQueryKey() {
  return ['v1', '/v1/email/deliverability-dashboard'] as const
}

export function getV1EmailDeliverabilityDashboardQueryOptions(
  options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['get']>[0],
) {
  return {
    queryKey: getV1EmailDeliverabilityDashboardQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['deliverability-dashboard'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailDeliverabilityDashboard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailDeliverabilityDashboardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailDeliverabilityDashboardQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['deliverability-dashboard'].get({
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

export function getPutV1EmailDeliverabilityDashboardMutationKey() {
  return ['v1', '/v1/email/deliverability-dashboard', 'PUT'] as const
}

export function getPutV1EmailDeliverabilityDashboardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[0]
      options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailDeliverabilityDashboardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['deliverability-dashboard'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailDeliverabilityDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['deliverability-dashboard']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[0]
            options?: Parameters<(typeof client.v1.email)['deliverability-dashboard']['put']>[1]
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
  const mutationDefaults = getPutV1EmailDeliverabilityDashboardMutationOptions<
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

export function getV1EmailDeliverabilityDashboardTestReportsReportIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>[0]
  >,
) {
  return [
    'v1',
    '/v1/email/deliverability-dashboard/test-reports/{ReportId}',
    toValue(params),
  ] as const
}

export function getV1EmailDeliverabilityDashboardTestReportsReportIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1EmailDeliverabilityDashboardTestReportsReportIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['deliverability-dashboard']
        ['test-reports'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailDeliverabilityDashboardTestReportsReportId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1.email)['deliverability-dashboard']['test-reports']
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
                  (typeof client.v1.email)['deliverability-dashboard']['test-reports']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailDeliverabilityDashboardTestReportsReportIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1EmailDeliverabilityDashboardTestReportsReportIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['deliverability-dashboard']
          ['test-reports'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1EmailDeliverabilityDashboardCampaignsCampaignIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>[0]
  >,
) {
  return [
    'v1',
    '/v1/email/deliverability-dashboard/campaigns/{CampaignId}',
    toValue(params),
  ] as const
}

export function getV1EmailDeliverabilityDashboardCampaignsCampaignIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV1EmailDeliverabilityDashboardCampaignsCampaignIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['deliverability-dashboard']
        .campaigns(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailDeliverabilityDashboardCampaignsCampaignId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailDeliverabilityDashboardCampaignsCampaignIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['campaigns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1EmailDeliverabilityDashboardCampaignsCampaignIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['deliverability-dashboard']
          .campaigns(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1EmailDeliverabilityDashboardTestReportsQueryKey(
  options?: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/deliverability-dashboard/test-reports', keyArgs] as const
}

export function getV1EmailDeliverabilityDashboardTestReportsQueryOptions(
  options?: Parameters<
    (typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']
  >[0],
) {
  return {
    queryKey: getV1EmailDeliverabilityDashboardTestReportsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['deliverability-dashboard']['test-reports'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailDeliverabilityDashboardTestReports<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']>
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
                (typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailDeliverabilityDashboardTestReportsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v1.email)['deliverability-dashboard']['test-reports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailDeliverabilityDashboardTestReportsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['deliverability-dashboard'][
          'test-reports'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v1.email)['deliverability-dashboard']['domains']>[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.v1.email)['deliverability-dashboard']['domains']
    >['campaigns#StartDate&EndDate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/email/deliverability-dashboard/domains/{SubscribedDomain}/campaigns#StartDate&EndDate',
    toValue(params),
    keyArgs,
  ] as const
}

export function getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v1.email)['deliverability-dashboard']['domains']>[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client.v1.email)['deliverability-dashboard']['domains']
    >['campaigns#StartDate&EndDate']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryKey(
        params,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['deliverability-dashboard']
        .domains(toValue(params))
        ['campaigns#StartDate&EndDate'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v1.email)['deliverability-dashboard']['domains']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1.email)['deliverability-dashboard']['domains']
                >['campaigns#StartDate&EndDate']['get']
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
                  (typeof client.v1.email)['deliverability-dashboard']['domains']
                >['campaigns#StartDate&EndDate']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.v1.email)['deliverability-dashboard']['domains']
      >['campaigns#StartDate&EndDate']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryKey(
          params,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['deliverability-dashboard']
          .domains(toValue(params))
          ['campaigns#StartDate&EndDate'].get({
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

export function getV1EmailTagsResourceArnQueryKey(
  options: Parameters<(typeof client.v1.email)['tags#ResourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/tags#ResourceArn', keyArgs] as const
}

export function getV1EmailTagsResourceArnQueryOptions(
  options: Parameters<(typeof client.v1.email)['tags#ResourceArn']['get']>[0],
) {
  return {
    queryKey: getV1EmailTagsResourceArnQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email['tags#ResourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1EmailTagsResourceArnQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.email)['tags#ResourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailTagsResourceArnQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email['tags#ResourceArn'].get({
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

export function getPutV1EmailAccountDedicatedIpsWarmupMutationKey() {
  return ['v1', '/v1/email/account/dedicated-ips/warmup', 'PUT'] as const
}

export function getPutV1EmailAccountDedicatedIpsWarmupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>[0]
      options?: Parameters<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailAccountDedicatedIpsWarmupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email.account['dedicated-ips'].warmup.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailAccountDedicatedIpsWarmup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>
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
            Awaited<ReturnType<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.email.account)['dedicated-ips']['warmup']['put']>[0]
            options?: Parameters<
              (typeof client.v1.email.account)['dedicated-ips']['warmup']['put']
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
  const mutationDefaults = getPutV1EmailAccountDedicatedIpsWarmupMutationOptions<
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

export function getPutV1EmailAccountSendingMutationKey() {
  return ['v1', '/v1/email/account/sending', 'PUT'] as const
}

export function getPutV1EmailAccountSendingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.account.sending.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.email.account.sending.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.email.account.sending.put>[0]
      options?: Parameters<typeof client.v1.email.account.sending.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailAccountSendingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email.account.sending.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailAccountSending<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.account.sending.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.email.account.sending.put>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v1.email.account.sending.put>[0]
            options?: Parameters<typeof client.v1.email.account.sending.put>[1]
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
  const mutationDefaults = getPutV1EmailAccountSendingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameDeliveryOptionsMutationKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/delivery-options',
    'PUT',
  ] as const
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameDeliveryOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailConfigurationSetsConfigurationSetNameDeliveryOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['configuration-sets'](toValue(params))[
        'delivery-options'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameDeliveryOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1.email)['configuration-sets']
                >['delivery-options']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['delivery-options']['put']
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
    getPutV1EmailConfigurationSetsConfigurationSetNameDeliveryOptionsMutationOptions<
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

export function getPutV1EmailConfigurationSetsConfigurationSetNameReputationOptionsMutationKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/reputation-options',
    'PUT',
  ] as const
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameReputationOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailConfigurationSetsConfigurationSetNameReputationOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['configuration-sets'](toValue(params))[
        'reputation-options'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameReputationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['reputation-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1.email)['configuration-sets']
                >['reputation-options']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<
                (typeof client.v1.email)['configuration-sets']
              >['reputation-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v1.email)['configuration-sets']
              >['reputation-options']['put']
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
    getPutV1EmailConfigurationSetsConfigurationSetNameReputationOptionsMutationOptions<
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

export function getPutV1EmailConfigurationSetsConfigurationSetNameSendingMutationKey() {
  return ['v1', '/v1/email/configuration-sets/{ConfigurationSetName}/sending', 'PUT'] as const
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameSendingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailConfigurationSetsConfigurationSetNameSendingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['configuration-sets'](
        toValue(params),
      ).sending.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameSending<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['sending']['put']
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
  const mutationDefaults = getPutV1EmailConfigurationSetsConfigurationSetNameSendingMutationOptions<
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

export function getPutV1EmailConfigurationSetsConfigurationSetNameTrackingOptionsMutationKey() {
  return [
    'v1',
    '/v1/email/configuration-sets/{ConfigurationSetName}/tracking-options',
    'PUT',
  ] as const
}

export function getPutV1EmailConfigurationSetsConfigurationSetNameTrackingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailConfigurationSetsConfigurationSetNameTrackingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['configuration-sets'](toValue(params))[
        'tracking-options'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailConfigurationSetsConfigurationSetNameTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['configuration-sets']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.v1.email)['configuration-sets']
                >['tracking-options']['put']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['configuration-sets']>['tracking-options']['put']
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
    getPutV1EmailConfigurationSetsConfigurationSetNameTrackingOptionsMutationOptions<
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

export function getPutV1EmailDedicatedIpsIPPoolMutationKey() {
  return ['v1', '/v1/email/dedicated-ips/{IP}/pool', 'PUT'] as const
}

export function getPutV1EmailDedicatedIpsIPPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['dedicated-ips']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailDedicatedIpsIPPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['dedicated-ips'](toValue(params)).pool.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailDedicatedIpsIPPool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['dedicated-ips']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['dedicated-ips']>['pool']['put']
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
  const mutationDefaults = getPutV1EmailDedicatedIpsIPPoolMutationOptions<TError, TOnMutateResult>(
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

export function getPutV1EmailDedicatedIpsIPWarmupMutationKey() {
  return ['v1', '/v1/email/dedicated-ips/{IP}/warmup', 'PUT'] as const
}

export function getPutV1EmailDedicatedIpsIPWarmupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['dedicated-ips']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailDedicatedIpsIPWarmupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['dedicated-ips'](toValue(params)).warmup.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailDedicatedIpsIPWarmup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.email)['dedicated-ips']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.email)['dedicated-ips']>['warmup']['put']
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
  const mutationDefaults = getPutV1EmailDedicatedIpsIPWarmupMutationOptions<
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

export function getPutV1EmailIdentitiesEmailIdentityDkimMutationKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}/dkim', 'PUT'] as const
}

export function getPutV1EmailIdentitiesEmailIdentityDkimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailIdentitiesEmailIdentityDkimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email
        .identities(toValue(params))
        .dkim.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailIdentitiesEmailIdentityDkim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['put']>[1]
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
  const mutationDefaults = getPutV1EmailIdentitiesEmailIdentityDkimMutationOptions<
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

export function getPutV1EmailIdentitiesEmailIdentityFeedbackMutationKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}/feedback', 'PUT'] as const
}

export function getPutV1EmailIdentitiesEmailIdentityFeedbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['feedback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['feedback']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.email.identities>['feedback']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.email.identities>['feedback']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailIdentitiesEmailIdentityFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email
        .identities(toValue(params))
        .feedback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailIdentitiesEmailIdentityFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['feedback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['feedback']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.email.identities>['feedback']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.email.identities>['feedback']['put']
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
  const mutationDefaults = getPutV1EmailIdentitiesEmailIdentityFeedbackMutationOptions<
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

export function getPutV1EmailIdentitiesEmailIdentityMailFromMutationKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}/mail-from', 'PUT'] as const
}

export function getPutV1EmailIdentitiesEmailIdentityMailFromMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailIdentitiesEmailIdentityMailFromMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email
        .identities(toValue(params))
        ['mail-from'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailIdentitiesEmailIdentityMailFrom<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.email.identities>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.email.identities>['mail-from']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.email.identities>['mail-from']['put']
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
  const mutationDefaults = getPutV1EmailIdentitiesEmailIdentityMailFromMutationOptions<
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

export function getPostV1EmailOutboundEmailsMutationKey() {
  return ['v1', '/v1/email/outbound-emails', 'POST'] as const
}

export function getPostV1EmailOutboundEmailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['outbound-emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['outbound-emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[0]
      options?: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailOutboundEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['outbound-emails'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailOutboundEmails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['outbound-emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['outbound-emails']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[0]
            options?: Parameters<(typeof client.v1.email)['outbound-emails']['post']>[1]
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
  const mutationDefaults = getPostV1EmailOutboundEmailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1EmailTagsMutationKey() {
  return ['v1', '/v1/email/tags', 'POST'] as const
}

export function getPostV1EmailTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.email.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.email.tags.post>[0]
      options?: Parameters<typeof client.v1.email.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmailTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1EmailTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.email.tags.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.email.tags.post>[0]
            options?: Parameters<typeof client.v1.email.tags.post>[1]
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
  const mutationDefaults = getPostV1EmailTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1EmailTagsResourceArnTagKeysMutationKey() {
  return ['v1', '/v1/email/tags#ResourceArn&TagKeys', 'DELETE'] as const
}

export function getDeleteV1EmailTagsResourceArnTagKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[0]
      options: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1EmailTagsResourceArnTagKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email['tags#ResourceArn&TagKeys'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1EmailTagsResourceArnTagKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[0]
            options: Parameters<(typeof client.v1.email)['tags#ResourceArn&TagKeys']['delete']>[1]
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
  const mutationDefaults = getDeleteV1EmailTagsResourceArnTagKeysMutationOptions<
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
