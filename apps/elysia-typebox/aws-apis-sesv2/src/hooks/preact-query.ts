import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2EmailMetricsBatchMutationKey() {
  return ['v2', '/v2/email/metrics/batch', 'POST'] as const
}

export function getPostV2EmailMetricsBatchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.metrics.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.metrics.batch.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.metrics.batch.post>[0]
      options?: Parameters<typeof client.v2.email.metrics.batch.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailMetricsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.metrics.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailMetricsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.metrics.batch.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.metrics.batch.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.metrics.batch.post>[0]
          options?: Parameters<typeof client.v2.email.metrics.batch.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailMetricsBatchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EmailConfigurationSetsQueryKey(
  options?: Parameters<(typeof client.v2.email)['configuration-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/configuration-sets', keyArgs] as const
}

export function getV2EmailConfigurationSetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.email)['configuration-sets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailConfigurationSetsQueryKey>
  >({
    queryKey: getV2EmailConfigurationSetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['configuration-sets'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailConfigurationSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailConfigurationSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['configuration-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmailConfigurationSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmailConfigurationSets<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailConfigurationSetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['configuration-sets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmailConfigurationSetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EmailConfigurationSetsMutationKey() {
  return ['v2', '/v2/email/configuration-sets', 'POST'] as const
}

export function getPostV2EmailConfigurationSetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailConfigurationSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[0]
          options?: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailConfigurationSetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryKey(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
) {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    params,
  ] as const
}

export function getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryKey>
  >({
    queryKey: getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params)[
        'event-destinations'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.email)['configuration-sets']
              >['event-destinations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.email)['configuration-sets']
              >['event-destinations']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailConfigurationSetsConfigurationSetNameEventDestinationsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EmailConfigurationSetsConfigurationSetNameEventDestinationsMutationKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    'POST',
  ] as const
}

export function getPostV2EmailConfigurationSetsConfigurationSetNameEventDestinationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['configuration-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailConfigurationSetsConfigurationSetNameEventDestinationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params)[
        'event-destinations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.email)['configuration-sets']
              >['event-destinations']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2EmailConfigurationSetsConfigurationSetNameEventDestinationsMutationOptions<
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

export function getV2EmailContactListsContactListNameContactsQueryKey(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/contact-lists/{ContactListName}/contacts', params, keyArgs] as const
}

export function getV2EmailContactListsContactListNameContactsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailContactListsContactListNameContactsQueryKey>
  >({
    queryKey: getV2EmailContactListsContactListNameContactsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['contact-lists'](params).contacts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailContactListsContactListNameContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailContactListsContactListNameContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailContactListsContactListNameContactsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailContactListsContactListNameContacts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailContactListsContactListNameContactsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailContactListsContactListNameContactsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EmailContactListsContactListNameContactsMutationKey() {
  return ['v2', '/v2/email/contact-lists/{ContactListName}/contacts', 'POST'] as const
}

export function getPostV2EmailContactListsContactListNameContactsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['contact-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailContactListsContactListNameContactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['contact-lists'](params).contacts.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailContactListsContactListNameContacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailContactListsContactListNameContactsMutationOptions<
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

export function getV2EmailContactListsQueryKey(
  options?: Parameters<(typeof client.v2.email)['contact-lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/contact-lists', keyArgs] as const
}

export function getV2EmailContactListsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.email)['contact-lists']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailContactListsQueryKey>
  >({
    queryKey: getV2EmailContactListsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['contact-lists'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailContactLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailContactListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['contact-lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmailContactListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmailContactLists<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailContactListsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['contact-lists']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmailContactListsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EmailContactListsMutationKey() {
  return ['v2', '/v2/email/contact-lists', 'POST'] as const
}

export function getPostV2EmailContactListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['contact-lists']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['contact-lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailContactListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['contact-lists'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailContactLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.email)['contact-lists']['post']>[0]
          options?: Parameters<(typeof client.v2.email)['contact-lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailContactListsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EmailCustomVerificationEmailTemplatesQueryKey(
  options?: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/custom-verification-email-templates', keyArgs] as const
}

export function getV2EmailCustomVerificationEmailTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailCustomVerificationEmailTemplatesQueryKey>
  >({
    queryKey: getV2EmailCustomVerificationEmailTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['custom-verification-email-templates'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailCustomVerificationEmailTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailCustomVerificationEmailTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailCustomVerificationEmailTemplatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailCustomVerificationEmailTemplates<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailCustomVerificationEmailTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailCustomVerificationEmailTemplatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EmailCustomVerificationEmailTemplatesMutationKey() {
  return ['v2', '/v2/email/custom-verification-email-templates', 'POST'] as const
}

export function getPostV2EmailCustomVerificationEmailTemplatesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['post']>[0]
      options?: Parameters<
        (typeof client.v2.email)['custom-verification-email-templates']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailCustomVerificationEmailTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['custom-verification-email-templates'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailCustomVerificationEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v2.email)['custom-verification-email-templates']['post']
          >[0]
          options?: Parameters<
            (typeof client.v2.email)['custom-verification-email-templates']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailCustomVerificationEmailTemplatesMutationOptions<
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

export function getV2EmailDedicatedIpPoolsQueryKey(
  options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/dedicated-ip-pools', keyArgs] as const
}

export function getV2EmailDedicatedIpPoolsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailDedicatedIpPoolsQueryKey>
  >({
    queryKey: getV2EmailDedicatedIpPoolsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['dedicated-ip-pools'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDedicatedIpPools<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDedicatedIpPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmailDedicatedIpPoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmailDedicatedIpPools<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDedicatedIpPoolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmailDedicatedIpPoolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EmailDedicatedIpPoolsMutationKey() {
  return ['v2', '/v2/email/dedicated-ip-pools', 'POST'] as const
}

export function getPostV2EmailDedicatedIpPoolsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailDedicatedIpPoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['dedicated-ip-pools'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailDedicatedIpPools<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[0]
          options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailDedicatedIpPoolsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmailDeliverabilityDashboardTestMutationKey() {
  return ['v2', '/v2/email/deliverability-dashboard/test', 'POST'] as const
}

export function getPostV2EmailDeliverabilityDashboardTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailDeliverabilityDashboardTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['deliverability-dashboard'].test.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailDeliverabilityDashboardTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>[0]
          options?: Parameters<
            (typeof client.v2.email)['deliverability-dashboard']['test']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailDeliverabilityDashboardTestMutationOptions<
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

export function getV2EmailIdentitiesQueryKey(
  options?: Parameters<typeof client.v2.email.identities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/identities', keyArgs] as const
}

export function getV2EmailIdentitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.email.identities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.identities.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.email.identities.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.email.identities.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailIdentitiesQueryKey>
  >({
    queryKey: getV2EmailIdentitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email.identities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailIdentities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.email.identities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.identities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.email.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmailIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmailIdentities<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.email.identities.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.identities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.identities.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailIdentitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.email.identities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmailIdentitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EmailIdentitiesMutationKey() {
  return ['v2', '/v2/email/identities', 'POST'] as const
}

export function getPostV2EmailIdentitiesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.identities.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.email.identities.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.identities.post>[0]
      options?: Parameters<typeof client.v2.email.identities.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailIdentitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.identities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.identities.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.identities.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.identities.post>[0]
          options?: Parameters<typeof client.v2.email.identities.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailIdentitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/policies/{PolicyName}', 'PUT'] as const
}

export function getPutV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  params2: Parameters<ReturnType<typeof client.v2.email.identities>['policies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email
        .identities(params)
        .policies(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailIdentitiesEmailIdentityPoliciesPolicyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  params2: Parameters<ReturnType<typeof client.v2.email.identities>['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationOptions<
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

export function getPostV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/policies/{PolicyName}', 'POST'] as const
}

export function getPostV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  params2: Parameters<ReturnType<typeof client.v2.email.identities>['policies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email
        .identities(params)
        .policies(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailIdentitiesEmailIdentityPoliciesPolicyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  params2: Parameters<ReturnType<typeof client.v2.email.identities>['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationOptions<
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

export function getDeleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/policies/{PolicyName}', 'DELETE'] as const
}

export function getDeleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  params2: Parameters<ReturnType<typeof client.v2.email.identities>['policies']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email
        .identities(params)
        .policies(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailIdentitiesEmailIdentityPoliciesPolicyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  params2: Parameters<ReturnType<typeof client.v2.email.identities>['policies']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameMutationOptions<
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

export function getV2EmailTemplatesQueryKey(
  options?: Parameters<typeof client.v2.email.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/templates', keyArgs] as const
}

export function getV2EmailTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.email.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.templates.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.email.templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.email.templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailTemplatesQueryKey>
  >({
    queryKey: getV2EmailTemplatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email.templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.email.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.email.templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.email.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmailTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmailTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.email.templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.email.templates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.email.templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmailTemplatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EmailTemplatesMutationKey() {
  return ['v2', '/v2/email/templates', 'POST'] as const
}

export function getPostV2EmailTemplatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.email.templates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.templates.post>[0]
      options?: Parameters<typeof client.v2.email.templates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailTemplatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.templates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.templates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.templates.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.templates.post>[0]
          options?: Parameters<typeof client.v2.email.templates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailTemplatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EmailImportJobsQueryKey(
  options?: Parameters<(typeof client.v2.email)['import-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/import-jobs', keyArgs] as const
}

export function getV2EmailImportJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.email)['import-jobs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailImportJobsQueryKey>
  >({
    queryKey: getV2EmailImportJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['import-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailImportJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailImportJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['import-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmailImportJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmailImportJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailImportJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['import-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmailImportJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2EmailImportJobsMutationKey() {
  return ['v2', '/v2/email/import-jobs', 'POST'] as const
}

export function getPostV2EmailImportJobsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['import-jobs']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['import-jobs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailImportJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['import-jobs'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailImportJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.email)['import-jobs']['post']>[0]
          options?: Parameters<(typeof client.v2.email)['import-jobs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailImportJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EmailConfigurationSetsConfigurationSetNameQueryKey(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
) {
  return ['v2', '/v2/email/configuration-sets/{ConfigurationSetName}', params] as const
}

export function getV2EmailConfigurationSetsConfigurationSetNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailConfigurationSetsConfigurationSetNameQueryKey>
  >({
    queryKey: getV2EmailConfigurationSetsConfigurationSetNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailConfigurationSetsConfigurationSetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailConfigurationSetsConfigurationSetNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailConfigurationSetsConfigurationSetNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailConfigurationSetsConfigurationSetName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailConfigurationSetsConfigurationSetNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailConfigurationSetsConfigurationSetNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2EmailConfigurationSetsConfigurationSetNameMutationKey() {
  return ['v2', '/v2/email/configuration-sets/{ConfigurationSetName}', 'DELETE'] as const
}

export function getDeleteV2EmailConfigurationSetsConfigurationSetNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['configuration-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailConfigurationSetsConfigurationSetNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EmailConfigurationSetsConfigurationSetNameMutationOptions<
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

export function getPutV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'PUT',
  ] as const
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params)
        ['event-destinations'](params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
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

export function getDeleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'DELETE',
  ] as const
}

export function getDeleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params)
        ['event-destinations'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameMutationOptions<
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

export function getV2EmailContactListsContactListNameContactsEmailAddressQueryKey(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
) {
  return [
    'v2',
    '/v2/email/contact-lists/{ContactListName}/contacts/{EmailAddress}',
    params,
    params2,
  ] as const
}

export function getV2EmailContactListsContactListNameContactsEmailAddressQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailContactListsContactListNameContactsEmailAddressQueryKey>
  >({
    queryKey: getV2EmailContactListsContactListNameContactsEmailAddressQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['contact-lists'](params)
        .contacts(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailContactListsContactListNameContactsEmailAddress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailContactListsContactListNameContactsEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailContactListsContactListNameContactsEmailAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailContactListsContactListNameContactsEmailAddress<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailContactListsContactListNameContactsEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailContactListsContactListNameContactsEmailAddressQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2EmailContactListsContactListNameContactsEmailAddressMutationKey() {
  return ['v2', '/v2/email/contact-lists/{ContactListName}/contacts/{EmailAddress}', 'PUT'] as const
}

export function getPutV2EmailContactListsContactListNameContactsEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailContactListsContactListNameContactsEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['contact-lists'](params)
        .contacts(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailContactListsContactListNameContactsEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2EmailContactListsContactListNameContactsEmailAddressMutationOptions<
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

export function getDeleteV2EmailContactListsContactListNameContactsEmailAddressMutationKey() {
  return [
    'v2',
    '/v2/email/contact-lists/{ContactListName}/contacts/{EmailAddress}',
    'DELETE',
  ] as const
}

export function getDeleteV2EmailContactListsContactListNameContactsEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailContactListsContactListNameContactsEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['contact-lists'](params)
        .contacts(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailContactListsContactListNameContactsEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2EmailContactListsContactListNameContactsEmailAddressMutationOptions<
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

export function getV2EmailContactListsContactListNameQueryKey(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
) {
  return ['v2', '/v2/email/contact-lists/{ContactListName}', params] as const
}

export function getV2EmailContactListsContactListNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailContactListsContactListNameQueryKey>
  >({
    queryKey: getV2EmailContactListsContactListNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['contact-lists'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailContactListsContactListName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailContactListsContactListNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailContactListsContactListNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailContactListsContactListName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailContactListsContactListNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailContactListsContactListNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2EmailContactListsContactListNameMutationKey() {
  return ['v2', '/v2/email/contact-lists/{ContactListName}', 'PUT'] as const
}

export function getPutV2EmailContactListsContactListNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['contact-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailContactListsContactListNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['contact-lists'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailContactListsContactListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailContactListsContactListNameMutationOptions<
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

export function getDeleteV2EmailContactListsContactListNameMutationKey() {
  return ['v2', '/v2/email/contact-lists/{ContactListName}', 'DELETE'] as const
}

export function getDeleteV2EmailContactListsContactListNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['contact-lists']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailContactListsContactListNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['contact-lists'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailContactListsContactListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EmailContactListsContactListNameMutationOptions<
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

export function getV2EmailCustomVerificationEmailTemplatesTemplateNameQueryKey(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
) {
  return ['v2', '/v2/email/custom-verification-email-templates/{TemplateName}', params] as const
}

export function getV2EmailCustomVerificationEmailTemplatesTemplateNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailCustomVerificationEmailTemplatesTemplateNameQueryKey>
  >({
    queryKey: getV2EmailCustomVerificationEmailTemplatesTemplateNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['custom-verification-email-templates'](
        params,
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailCustomVerificationEmailTemplatesTemplateName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailCustomVerificationEmailTemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailCustomVerificationEmailTemplatesTemplateNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailCustomVerificationEmailTemplatesTemplateName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailCustomVerificationEmailTemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailCustomVerificationEmailTemplatesTemplateNameQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2EmailCustomVerificationEmailTemplatesTemplateNameMutationKey() {
  return ['v2', '/v2/email/custom-verification-email-templates/{TemplateName}', 'PUT'] as const
}

export function getPutV2EmailCustomVerificationEmailTemplatesTemplateNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailCustomVerificationEmailTemplatesTemplateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['custom-verification-email-templates'](
        params,
      ).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailCustomVerificationEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailCustomVerificationEmailTemplatesTemplateNameMutationOptions<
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

export function getDeleteV2EmailCustomVerificationEmailTemplatesTemplateNameMutationKey() {
  return ['v2', '/v2/email/custom-verification-email-templates/{TemplateName}', 'DELETE'] as const
}

export function getDeleteV2EmailCustomVerificationEmailTemplatesTemplateNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailCustomVerificationEmailTemplatesTemplateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['custom-verification-email-templates'](
        params,
      ).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailCustomVerificationEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2EmailCustomVerificationEmailTemplatesTemplateNameMutationOptions<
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

export function getV2EmailDedicatedIpPoolsPoolNameQueryKey(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
) {
  return ['v2', '/v2/email/dedicated-ip-pools/{PoolName}', params] as const
}

export function getV2EmailDedicatedIpPoolsPoolNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailDedicatedIpPoolsPoolNameQueryKey>
  >({
    queryKey: getV2EmailDedicatedIpPoolsPoolNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['dedicated-ip-pools'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDedicatedIpPoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDedicatedIpPoolsPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailDedicatedIpPoolsPoolNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailDedicatedIpPoolsPoolName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDedicatedIpPoolsPoolNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailDedicatedIpPoolsPoolNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2EmailDedicatedIpPoolsPoolNameMutationKey() {
  return ['v2', '/v2/email/dedicated-ip-pools/{PoolName}', 'DELETE'] as const
}

export function getDeleteV2EmailDedicatedIpPoolsPoolNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailDedicatedIpPoolsPoolNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['dedicated-ip-pools'](params).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailDedicatedIpPoolsPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EmailDedicatedIpPoolsPoolNameMutationOptions<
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

export function getV2EmailIdentitiesEmailIdentityQueryKey(
  params: Parameters<typeof client.v2.email.identities>[0],
) {
  return ['v2', '/v2/email/identities/{EmailIdentity}', params] as const
}

export function getV2EmailIdentitiesEmailIdentityQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: Parameters<ReturnType<typeof client.v2.email.identities>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailIdentitiesEmailIdentityQueryKey>
  >({
    queryKey: getV2EmailIdentitiesEmailIdentityQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email
        .identities(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailIdentitiesEmailIdentity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailIdentitiesEmailIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.email.identities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailIdentitiesEmailIdentityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailIdentitiesEmailIdentity<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailIdentitiesEmailIdentityQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.email.identities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailIdentitiesEmailIdentityQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2EmailIdentitiesEmailIdentityMutationKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}', 'DELETE'] as const
}

export function getDeleteV2EmailIdentitiesEmailIdentityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.email.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailIdentitiesEmailIdentityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.identities(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailIdentitiesEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EmailIdentitiesEmailIdentityMutationOptions<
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

export function getV2EmailTemplatesTemplateNameQueryKey(
  params: Parameters<typeof client.v2.email.templates>[0],
) {
  return ['v2', '/v2/email/templates/{TemplateName}', params] as const
}

export function getV2EmailTemplatesTemplateNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: Parameters<ReturnType<typeof client.v2.email.templates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailTemplatesTemplateNameQueryKey>
  >({
    queryKey: getV2EmailTemplatesTemplateNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email
        .templates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailTemplatesTemplateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailTemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.email.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailTemplatesTemplateNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailTemplatesTemplateName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailTemplatesTemplateNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.email.templates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailTemplatesTemplateNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2EmailTemplatesTemplateNameMutationKey() {
  return ['v2', '/v2/email/templates/{TemplateName}', 'PUT'] as const
}

export function getPutV2EmailTemplatesTemplateNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.email.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailTemplatesTemplateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.templates(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailTemplatesTemplateNameMutationOptions<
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

export function getDeleteV2EmailTemplatesTemplateNameMutationKey() {
  return ['v2', '/v2/email/templates/{TemplateName}', 'DELETE'] as const
}

export function getDeleteV2EmailTemplatesTemplateNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.email.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailTemplatesTemplateNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.templates(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EmailTemplatesTemplateNameMutationOptions<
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

export function getV2EmailSuppressionAddressesEmailAddressQueryKey(
  params: Parameters<typeof client.v2.email.suppression.addresses>[0],
) {
  return ['v2', '/v2/email/suppression/addresses/{EmailAddress}', params] as const
}

export function getV2EmailSuppressionAddressesEmailAddressQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.suppression.addresses>[0],
  options?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailSuppressionAddressesEmailAddressQueryKey>
  >({
    queryKey: getV2EmailSuppressionAddressesEmailAddressQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email.suppression
        .addresses(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailSuppressionAddressesEmailAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.suppression.addresses>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailSuppressionAddressesEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailSuppressionAddressesEmailAddressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailSuppressionAddressesEmailAddress<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.suppression.addresses>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailSuppressionAddressesEmailAddressQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailSuppressionAddressesEmailAddressQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2EmailSuppressionAddressesEmailAddressMutationKey() {
  return ['v2', '/v2/email/suppression/addresses/{EmailAddress}', 'DELETE'] as const
}

export function getDeleteV2EmailSuppressionAddressesEmailAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.email.suppression.addresses>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailSuppressionAddressesEmailAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.suppression
        .addresses(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailSuppressionAddressesEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.suppression.addresses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.email.suppression.addresses>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EmailSuppressionAddressesEmailAddressMutationOptions<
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

export function getV2EmailAccountQueryKey() {
  return ['v2', '/v2/email/account'] as const
}

export function getV2EmailAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.email.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailAccountQueryKey>
  >({
    queryKey: getV2EmailAccountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailAccount<
  TData = Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.email.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmailAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmailAccount<
  TData = Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.email.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmailAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryKey(
  options: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    keyArgs,
  ] as const
}

export function getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryKey>
  >({
    queryKey: getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['deliverability-dashboard'][
        'blacklist-report#BlacklistItemNames'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EmailDedicatedIpsIPQueryKey(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
) {
  return ['v2', '/v2/email/dedicated-ips/{IP}', params] as const
}

export function getV2EmailDedicatedIpsIPQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailDedicatedIpsIPQueryKey>
  >({
    queryKey: getV2EmailDedicatedIpsIPQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['dedicated-ips'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDedicatedIpsIP<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDedicatedIpsIPQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailDedicatedIpsIPQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailDedicatedIpsIP<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDedicatedIpsIPQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailDedicatedIpsIPQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EmailDedicatedIpsQueryKey(
  options?: Parameters<(typeof client.v2.email)['dedicated-ips']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/dedicated-ips', keyArgs] as const
}

export function getV2EmailDedicatedIpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.email)['dedicated-ips']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailDedicatedIpsQueryKey>
  >({
    queryKey: getV2EmailDedicatedIpsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['dedicated-ips'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDedicatedIps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDedicatedIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['dedicated-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmailDedicatedIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmailDedicatedIps<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDedicatedIpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['dedicated-ips']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmailDedicatedIpsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EmailDeliverabilityDashboardQueryKey() {
  return ['v2', '/v2/email/deliverability-dashboard'] as const
}

export function getV2EmailDeliverabilityDashboardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailDeliverabilityDashboardQueryKey>
  >({
    queryKey: getV2EmailDeliverabilityDashboardQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['deliverability-dashboard'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDeliverabilityDashboard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDeliverabilityDashboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailDeliverabilityDashboardQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailDeliverabilityDashboard<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDeliverabilityDashboardQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailDeliverabilityDashboardQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2EmailDeliverabilityDashboardMutationKey() {
  return ['v2', '/v2/email/deliverability-dashboard', 'PUT'] as const
}

export function getPutV2EmailDeliverabilityDashboardMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[0]
      options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailDeliverabilityDashboardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['deliverability-dashboard'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailDeliverabilityDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[0]
          options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailDeliverabilityDashboardMutationOptions<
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

export function getV2EmailDeliverabilityDashboardTestReportsReportIdQueryKey(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>[0],
) {
  return ['v2', '/v2/email/deliverability-dashboard/test-reports/{ReportId}', params] as const
}

export function getV2EmailDeliverabilityDashboardTestReportsReportIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailDeliverabilityDashboardTestReportsReportIdQueryKey>
  >({
    queryKey: getV2EmailDeliverabilityDashboardTestReportsReportIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['deliverability-dashboard']
        ['test-reports'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDeliverabilityDashboardTestReportsReportId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.email)['deliverability-dashboard']['test-reports']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDeliverabilityDashboardTestReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailDeliverabilityDashboardTestReportsReportIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailDeliverabilityDashboardTestReportsReportId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.email)['deliverability-dashboard']['test-reports']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDeliverabilityDashboardTestReportsReportIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailDeliverabilityDashboardTestReportsReportIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EmailDeliverabilityDashboardCampaignsCampaignIdQueryKey(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>[0],
) {
  return ['v2', '/v2/email/deliverability-dashboard/campaigns/{CampaignId}', params] as const
}

export function getV2EmailDeliverabilityDashboardCampaignsCampaignIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailDeliverabilityDashboardCampaignsCampaignIdQueryKey>
  >({
    queryKey: getV2EmailDeliverabilityDashboardCampaignsCampaignIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['deliverability-dashboard']
        .campaigns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDeliverabilityDashboardCampaignsCampaignId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDeliverabilityDashboardCampaignsCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailDeliverabilityDashboardCampaignsCampaignIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailDeliverabilityDashboardCampaignsCampaignId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDeliverabilityDashboardCampaignsCampaignIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailDeliverabilityDashboardCampaignsCampaignIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EmailIdentitiesEmailIdentityPoliciesQueryKey(
  params: Parameters<typeof client.v2.email.identities>[0],
) {
  return ['v2', '/v2/email/identities/{EmailIdentity}/policies', params] as const
}

export function getV2EmailIdentitiesEmailIdentityPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: Parameters<ReturnType<typeof client.v2.email.identities>['policies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailIdentitiesEmailIdentityPoliciesQueryKey>
  >({
    queryKey: getV2EmailIdentitiesEmailIdentityPoliciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email
        .identities(params)
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailIdentitiesEmailIdentityPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailIdentitiesEmailIdentityPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.email.identities>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailIdentitiesEmailIdentityPoliciesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailIdentitiesEmailIdentityPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailIdentitiesEmailIdentityPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.email.identities>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailIdentitiesEmailIdentityPoliciesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EmailImportJobsJobIdQueryKey(
  params: Parameters<(typeof client.v2.email)['import-jobs']>[0],
) {
  return ['v2', '/v2/email/import-jobs/{JobId}', params] as const
}

export function getV2EmailImportJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['import-jobs']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailImportJobsJobIdQueryKey>
  >({
    queryKey: getV2EmailImportJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['import-jobs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailImportJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['import-jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailImportJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailImportJobsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailImportJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['import-jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailImportJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailImportJobsJobIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EmailDeliverabilityDashboardTestReportsQueryKey(
  options?: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/deliverability-dashboard/test-reports', keyArgs] as const
}

export function getV2EmailDeliverabilityDashboardTestReportsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailDeliverabilityDashboardTestReportsQueryKey>
  >({
    queryKey: getV2EmailDeliverabilityDashboardTestReportsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['deliverability-dashboard']['test-reports'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDeliverabilityDashboardTestReports<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDeliverabilityDashboardTestReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailDeliverabilityDashboardTestReportsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailDeliverabilityDashboardTestReports<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailDeliverabilityDashboardTestReportsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailDeliverabilityDashboardTestReportsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryKey(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['domains']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.v2.email)['deliverability-dashboard']['domains']
    >['campaigns#StartDate&EndDate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/email/deliverability-dashboard/domains/{SubscribedDomain}/campaigns#StartDate&EndDate',
    params,
    keyArgs,
  ] as const
}

export function getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['domains']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.v2.email)['deliverability-dashboard']['domains']
    >['campaigns#StartDate&EndDate']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2.email)['deliverability-dashboard']['domains']
          >['campaigns#StartDate&EndDate']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryKey
    >
  >({
    queryKey:
      getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryKey(
        params,
        options,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['deliverability-dashboard']
        .domains(params)
        ['campaigns#StartDate&EndDate'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['domains']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.email)['deliverability-dashboard']['domains']
              >['campaigns#StartDate&EndDate']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['domains']
      >['campaigns#StartDate&EndDate']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['domains']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.email)['deliverability-dashboard']['domains']
              >['campaigns#StartDate&EndDate']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['domains']
      >['campaigns#StartDate&EndDate']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2EmailVdmRecommendationsMutationKey() {
  return ['v2', '/v2/email/vdm/recommendations', 'POST'] as const
}

export function getPostV2EmailVdmRecommendationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.vdm.recommendations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.vdm.recommendations.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.vdm.recommendations.post>[0]
      options?: Parameters<typeof client.v2.email.vdm.recommendations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailVdmRecommendationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.vdm.recommendations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailVdmRecommendations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.vdm.recommendations.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.vdm.recommendations.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.vdm.recommendations.post>[0]
          options?: Parameters<typeof client.v2.email.vdm.recommendations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailVdmRecommendationsMutationOptions<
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

export function getV2EmailSuppressionAddressesQueryKey(
  options?: Parameters<typeof client.v2.email.suppression.addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/suppression/addresses', keyArgs] as const
}

export function getV2EmailSuppressionAddressesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.email.suppression.addresses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailSuppressionAddressesQueryKey>
  >({
    queryKey: getV2EmailSuppressionAddressesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email.suppression.addresses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailSuppressionAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailSuppressionAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.email.suppression.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2EmailSuppressionAddressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EmailSuppressionAddresses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailSuppressionAddressesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.email.suppression.addresses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EmailSuppressionAddressesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2EmailSuppressionAddressesMutationKey() {
  return ['v2', '/v2/email/suppression/addresses', 'PUT'] as const
}

export function getPutV2EmailSuppressionAddressesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.suppression.addresses.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.suppression.addresses.put>[0]
      options?: Parameters<typeof client.v2.email.suppression.addresses.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailSuppressionAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.suppression.addresses.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailSuppressionAddresses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.suppression.addresses.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.suppression.addresses.put>[0]
          options?: Parameters<typeof client.v2.email.suppression.addresses.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailSuppressionAddressesMutationOptions<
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

export function getV2EmailTagsResourceArnQueryKey(
  options: Parameters<(typeof client.v2.email)['tags#ResourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/tags#ResourceArn', keyArgs] as const
}

export function getV2EmailTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2.email)['tags#ResourceArn']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmailTagsResourceArnQueryKey>
  >({
    queryKey: getV2EmailTagsResourceArnQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.email['tags#ResourceArn'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmailTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.email)['tags#ResourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EmailTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmailTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmailTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2.email)['tags#ResourceArn']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EmailTagsResourceArnQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2EmailAccountDedicatedIpsWarmupMutationKey() {
  return ['v2', '/v2/email/account/dedicated-ips/warmup', 'PUT'] as const
}

export function getPutV2EmailAccountDedicatedIpsWarmupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>[0]
      options?: Parameters<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailAccountDedicatedIpsWarmupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.account['dedicated-ips'].warmup.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailAccountDedicatedIpsWarmup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>[0]
          options?: Parameters<
            (typeof client.v2.email.account)['dedicated-ips']['warmup']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailAccountDedicatedIpsWarmupMutationOptions<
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

export function getPostV2EmailAccountDetailsMutationKey() {
  return ['v2', '/v2/email/account/details', 'POST'] as const
}

export function getPostV2EmailAccountDetailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.details.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.account.details.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.account.details.post>[0]
      options?: Parameters<typeof client.v2.email.account.details.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailAccountDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.account.details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailAccountDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.details.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.account.details.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.account.details.post>[0]
          options?: Parameters<typeof client.v2.email.account.details.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailAccountDetailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2EmailAccountSendingMutationKey() {
  return ['v2', '/v2/email/account/sending', 'PUT'] as const
}

export function getPutV2EmailAccountSendingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.sending.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.account.sending.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.account.sending.put>[0]
      options?: Parameters<typeof client.v2.email.account.sending.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailAccountSendingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.account.sending.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailAccountSending<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.sending.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.account.sending.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.account.sending.put>[0]
          options?: Parameters<typeof client.v2.email.account.sending.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailAccountSendingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2EmailAccountSuppressionMutationKey() {
  return ['v2', '/v2/email/account/suppression', 'PUT'] as const
}

export function getPutV2EmailAccountSuppressionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.account.suppression.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.account.suppression.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.account.suppression.put>[0]
      options?: Parameters<typeof client.v2.email.account.suppression.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailAccountSuppressionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.account.suppression.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailAccountSuppression<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.account.suppression.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.account.suppression.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.account.suppression.put>[0]
          options?: Parameters<typeof client.v2.email.account.suppression.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailAccountSuppressionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2EmailAccountVdmMutationKey() {
  return ['v2', '/v2/email/account/vdm', 'PUT'] as const
}

export function getPutV2EmailAccountVdmMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.vdm.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.email.account.vdm.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.account.vdm.put>[0]
      options?: Parameters<typeof client.v2.email.account.vdm.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailAccountVdmMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.account.vdm.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailAccountVdm<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.vdm.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.email.account.vdm.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.account.vdm.put>[0]
          options?: Parameters<typeof client.v2.email.account.vdm.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailAccountVdmMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsMutationKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/delivery-options',
    'PUT',
  ] as const
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['configuration-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params)[
        'delivery-options'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameDeliveryOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsMutationOptions<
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

export function getPutV2EmailConfigurationSetsConfigurationSetNameReputationOptionsMutationKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/reputation-options',
    'PUT',
  ] as const
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameReputationOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['configuration-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailConfigurationSetsConfigurationSetNameReputationOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params)[
        'reputation-options'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameReputationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.email)['configuration-sets']
              >['reputation-options']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2EmailConfigurationSetsConfigurationSetNameReputationOptionsMutationOptions<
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

export function getPutV2EmailConfigurationSetsConfigurationSetNameSendingMutationKey() {
  return ['v2', '/v2/email/configuration-sets/{ConfigurationSetName}/sending', 'PUT'] as const
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameSendingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['configuration-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailConfigurationSetsConfigurationSetNameSendingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params).sending.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameSending<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailConfigurationSetsConfigurationSetNameSendingMutationOptions<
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

export function getPutV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsMutationKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/suppression-options',
    'PUT',
  ] as const
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['configuration-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params)[
        'suppression-options'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameSuppressionOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2.email)['configuration-sets']
              >['suppression-options']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsMutationOptions<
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

export function getPutV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsMutationKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/tracking-options',
    'PUT',
  ] as const
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['configuration-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params)[
        'tracking-options'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsMutationOptions<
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

export function getPutV2EmailConfigurationSetsConfigurationSetNameVdmOptionsMutationKey() {
  return ['v2', '/v2/email/configuration-sets/{ConfigurationSetName}/vdm-options', 'PUT'] as const
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameVdmOptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['configuration-sets']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailConfigurationSetsConfigurationSetNameVdmOptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['configuration-sets'](params)[
        'vdm-options'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameVdmOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2EmailConfigurationSetsConfigurationSetNameVdmOptionsMutationOptions<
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

export function getPutV2EmailDedicatedIpsIPPoolMutationKey() {
  return ['v2', '/v2/email/dedicated-ips/{IP}/pool', 'PUT'] as const
}

export function getPutV2EmailDedicatedIpsIPPoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailDedicatedIpsIPPoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['dedicated-ips'](params).pool.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailDedicatedIpsIPPool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailDedicatedIpsIPPoolMutationOptions<TError, TOnMutateResult>(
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

export function getPutV2EmailDedicatedIpPoolsPoolNameScalingMutationKey() {
  return ['v2', '/v2/email/dedicated-ip-pools/{PoolName}/scaling', 'PUT'] as const
}

export function getPutV2EmailDedicatedIpPoolsPoolNameScalingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailDedicatedIpPoolsPoolNameScalingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['dedicated-ip-pools'](params).scaling.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailDedicatedIpPoolsPoolNameScaling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailDedicatedIpPoolsPoolNameScalingMutationOptions<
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

export function getPutV2EmailDedicatedIpsIPWarmupMutationKey() {
  return ['v2', '/v2/email/dedicated-ips/{IP}/warmup', 'PUT'] as const
}

export function getPutV2EmailDedicatedIpsIPWarmupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailDedicatedIpsIPWarmupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['dedicated-ips'](params).warmup.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailDedicatedIpsIPWarmup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailDedicatedIpsIPWarmupMutationOptions<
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

export function getPutV2EmailIdentitiesEmailIdentityConfigurationSetMutationKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/configuration-set', 'PUT'] as const
}

export function getPutV2EmailIdentitiesEmailIdentityConfigurationSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.email.identities>['configuration-set']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.email.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.email.identities>['configuration-set']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.email.identities>['configuration-set']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.email.identities>['configuration-set']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailIdentitiesEmailIdentityConfigurationSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email
        .identities(params)
        ['configuration-set'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailIdentitiesEmailIdentityConfigurationSet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.email.identities>['configuration-set']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.email.identities>['configuration-set']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.email.identities>['configuration-set']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.email.identities>['configuration-set']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailIdentitiesEmailIdentityConfigurationSetMutationOptions<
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

export function getPutV2EmailIdentitiesEmailIdentityDkimMutationKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/dkim', 'PUT'] as const
}

export function getPutV2EmailIdentitiesEmailIdentityDkimMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['dkim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.email.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['dkim']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailIdentitiesEmailIdentityDkimMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.identities(params).dkim.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailIdentitiesEmailIdentityDkim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['dkim']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['dkim']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailIdentitiesEmailIdentityDkimMutationOptions<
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

export function getPutV1EmailIdentitiesEmailIdentityDkimSigningMutationKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}/dkim/signing', 'PUT'] as const
}

export function getPutV1EmailIdentitiesEmailIdentityDkimSigningMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.email.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1EmailIdentitiesEmailIdentityDkimSigningMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.email
        .identities(params)
        .dkim.signing.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1EmailIdentitiesEmailIdentityDkimSigning<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.email.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1EmailIdentitiesEmailIdentityDkimSigningMutationOptions<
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

export function getPutV2EmailIdentitiesEmailIdentityFeedbackMutationKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/feedback', 'PUT'] as const
}

export function getPutV2EmailIdentitiesEmailIdentityFeedbackMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['feedback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.email.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['feedback']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.email.identities>['feedback']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.email.identities>['feedback']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailIdentitiesEmailIdentityFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.identities(params).feedback.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailIdentitiesEmailIdentityFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['feedback']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['feedback']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.email.identities>['feedback']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.email.identities>['feedback']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailIdentitiesEmailIdentityFeedbackMutationOptions<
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

export function getPutV2EmailIdentitiesEmailIdentityMailFromMutationKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/mail-from', 'PUT'] as const
}

export function getPutV2EmailIdentitiesEmailIdentityMailFromMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.email.identities>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2EmailIdentitiesEmailIdentityMailFromMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email
        .identities(params)
        ['mail-from'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2EmailIdentitiesEmailIdentityMailFrom<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2EmailIdentitiesEmailIdentityMailFromMutationOptions<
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

export function getPostV2EmailOutboundBulkEmailsMutationKey() {
  return ['v2', '/v2/email/outbound-bulk-emails', 'POST'] as const
}

export function getPostV2EmailOutboundBulkEmailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['outbound-bulk-emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['outbound-bulk-emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailOutboundBulkEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['outbound-bulk-emails'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailOutboundBulkEmails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['outbound-bulk-emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['outbound-bulk-emails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[0]
          options?: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailOutboundBulkEmailsMutationOptions<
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

export function getPostV2EmailOutboundCustomVerificationEmailsMutationKey() {
  return ['v2', '/v2/email/outbound-custom-verification-emails', 'POST'] as const
}

export function getPostV2EmailOutboundCustomVerificationEmailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>[0]
      options?: Parameters<
        (typeof client.v2.email)['outbound-custom-verification-emails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailOutboundCustomVerificationEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['outbound-custom-verification-emails'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailOutboundCustomVerificationEmails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v2.email)['outbound-custom-verification-emails']['post']
          >[0]
          options?: Parameters<
            (typeof client.v2.email)['outbound-custom-verification-emails']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailOutboundCustomVerificationEmailsMutationOptions<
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

export function getPostV2EmailOutboundEmailsMutationKey() {
  return ['v2', '/v2/email/outbound-emails', 'POST'] as const
}

export function getPostV2EmailOutboundEmailsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['outbound-emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['outbound-emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailOutboundEmailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['outbound-emails'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailOutboundEmails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['outbound-emails']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['outbound-emails']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[0]
          options?: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailOutboundEmailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmailTagsMutationKey() {
  return ['v2', '/v2/email/tags', 'POST'] as const
}

export function getPostV2EmailTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.email.tags.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.email.tags.post>[0]
      options?: Parameters<typeof client.v2.email.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.tags.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.email.tags.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.email.tags.post>[0]
          options?: Parameters<typeof client.v2.email.tags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2EmailTemplatesTemplateNameRenderMutationKey() {
  return ['v2', '/v2/email/templates/{TemplateName}/render', 'POST'] as const
}

export function getPostV2EmailTemplatesTemplateNameRenderMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['render']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.email.templates>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['render']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EmailTemplatesTemplateNameRenderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email.templates(params).render.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EmailTemplatesTemplateNameRender<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['render']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['render']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2EmailTemplatesTemplateNameRenderMutationOptions<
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

export function getDeleteV2EmailTagsResourceArnTagKeysMutationKey() {
  return ['v2', '/v2/email/tags#ResourceArn&TagKeys', 'DELETE'] as const
}

export function getDeleteV2EmailTagsResourceArnTagKeysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[0]
      options: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2EmailTagsResourceArnTagKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.email['tags#ResourceArn&TagKeys'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2EmailTagsResourceArnTagKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[0]
          options: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2EmailTagsResourceArnTagKeysMutationOptions<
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
