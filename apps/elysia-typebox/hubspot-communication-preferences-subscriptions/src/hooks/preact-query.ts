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

export function getCommunicationPreferencesKey() {
  return ['communication-preferences'] as const
}

export function getCommunicationPreferences202609DefinitionsQueryKey(
  options?: Parameters<
    (typeof client)['communication-preferences']['2026-09']['definitions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/definitions',
    keyArgs,
  ] as const
}

export function getCommunicationPreferences202609DefinitionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client)['communication-preferences']['2026-09']['definitions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommunicationPreferences202609DefinitionsQueryKey>
  >({
    queryKey: getCommunicationPreferences202609DefinitionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['communication-preferences']['2026-09'].definitions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommunicationPreferences202609Definitions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['definitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationPreferences202609DefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['communication-preferences']['2026-09']['definitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommunicationPreferences202609DefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommunicationPreferences202609Definitions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['definitions']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['definitions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationPreferences202609DefinitionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client)['communication-preferences']['2026-09']['definitions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommunicationPreferences202609DefinitionsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCommunicationPreferences202609StatusesBatchReadMutationKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/batch/read',
    'POST',
  ] as const
}

export function getPostCommunicationPreferences202609StatusesBatchReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
      >[0]
      options: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommunicationPreferences202609StatusesBatchReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['communication-preferences'][
        '2026-09'
      ].statuses.batch.read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommunicationPreferences202609StatusesBatchRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
      >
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
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
          >[0]
          options: Parameters<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['read']['post']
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
  const mutationDefaults = getPostCommunicationPreferences202609StatusesBatchReadMutationOptions<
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

export function getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllMutationKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
    'POST',
  ] as const
}

export function getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
      >[0]
      options: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['communication-preferences']['2026-09'].statuses.batch[
        'unsubscribe-all'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommunicationPreferences202609StatusesBatchUnsubscribeAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
      >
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
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
          >[0]
          options: Parameters<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['post']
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
    getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllMutationOptions<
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

export function getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllReadMutationKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
    'POST',
  ] as const
}

export function getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllReadMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
      >[0]
      options: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllReadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['communication-preferences']['2026-09'].statuses.batch[
        'unsubscribe-all'
      ].read.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommunicationPreferences202609StatusesBatchUnsubscribeAllRead<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
      >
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
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
          >[0]
          options: Parameters<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['unsubscribe-all']['read']['post']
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
    getPostCommunicationPreferences202609StatusesBatchUnsubscribeAllReadMutationOptions<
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

export function getPostCommunicationPreferences202609StatusesBatchWriteMutationKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/batch/write',
    'POST',
  ] as const
}

export function getPostCommunicationPreferences202609StatusesBatchWriteMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
      >[0]
      options?: Parameters<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommunicationPreferences202609StatusesBatchWriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['communication-preferences'][
        '2026-09'
      ].statuses.batch.write.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommunicationPreferences202609StatusesBatchWrite<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
      >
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
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
          >[0]
          options?: Parameters<
            (typeof client)['communication-preferences']['2026-09']['statuses']['batch']['write']['post']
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
  const mutationDefaults = getPostCommunicationPreferences202609StatusesBatchWriteMutationOptions<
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

export function getCommunicationPreferences202609StatusesSubscriberIdStringQueryKey(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: Parameters<
    ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/{subscriberIdString}',
    params,
    keyArgs,
  ] as const
}

export function getCommunicationPreferences202609StatusesSubscriberIdStringQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: Parameters<
    ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommunicationPreferences202609StatusesSubscriberIdStringQueryKey>
  >({
    queryKey: getCommunicationPreferences202609StatusesSubscriberIdStringQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['communication-preferences']['2026-09']
        .statuses(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommunicationPreferences202609StatusesSubscriberIdString<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationPreferences202609StatusesSubscriberIdStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCommunicationPreferences202609StatusesSubscriberIdStringQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommunicationPreferences202609StatusesSubscriberIdString<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommunicationPreferences202609StatusesSubscriberIdStringQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommunicationPreferences202609StatusesSubscriberIdStringQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCommunicationPreferences202609StatusesSubscriberIdStringMutationKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/{subscriberIdString}',
    'POST',
  ] as const
}

export function getPostCommunicationPreferences202609StatusesSubscriberIdStringMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommunicationPreferences202609StatusesSubscriberIdStringMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['communication-preferences']['2026-09']
        .statuses(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommunicationPreferences202609StatusesSubscriberIdString<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['communication-preferences']['2026-09']['statuses']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['communication-preferences']['2026-09']['statuses']>['post']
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
    getPostCommunicationPreferences202609StatusesSubscriberIdStringMutationOptions<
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

export function getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQueryKey(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['communication-preferences']['2026-09']['statuses']
    >['unsubscribe-all']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
    params,
    keyArgs,
  ] as const
}

export function getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['communication-preferences']['2026-09']['statuses']
    >['unsubscribe-all']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']
          >['unsubscribe-all']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQueryKey
    >
  >({
    queryKey: getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQueryKey(
      params,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['communication-preferences']['2026-09']
        .statuses(params)
        ['unsubscribe-all'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['communication-preferences']['2026-09']['statuses']
              >['unsubscribe-all']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']
      >['unsubscribe-all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['communication-preferences']['2026-09']['statuses']
              >['unsubscribe-all']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['communication-preferences']['2026-09']['statuses']
      >['unsubscribe-all']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllMutationKey() {
  return [
    'communication-preferences',
    '/communication-preferences/2026-09/statuses/{subscriberIdString}/unsubscribe-all',
    'POST',
  ] as const
}

export function getPostCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['communication-preferences']['2026-09']['statuses']
          >['unsubscribe-all']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['post']
      >[0]
      options: Parameters<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['communication-preferences']['2026-09']
        .statuses(params)
        ['unsubscribe-all'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['communication-preferences']['2026-09']['statuses']
        >['unsubscribe-all']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['communication-preferences']['2026-09']['statuses']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['communication-preferences']['2026-09']['statuses']
              >['unsubscribe-all']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']
            >['unsubscribe-all']['post']
          >[0]
          options: Parameters<
            ReturnType<
              (typeof client)['communication-preferences']['2026-09']['statuses']
            >['unsubscribe-all']['post']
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
    getPostCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAllMutationOptions<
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
