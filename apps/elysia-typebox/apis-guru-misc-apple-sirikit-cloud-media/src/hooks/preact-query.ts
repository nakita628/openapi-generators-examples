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

export function getConfigurationKey() {
  return ['configuration'] as const
}

export function getIntentKey() {
  return ['intent'] as const
}

export function getQueuesKey() {
  return ['queues'] as const
}

export function getConfigurationQueryKey() {
  return ['configuration', '/configuration'] as const
}

export function getConfigurationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(options: Parameters<typeof client.configuration.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigurationQueryKey>
  >({
    queryKey: getConfigurationQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.configuration.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useConfiguration<
  TData = Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseConfiguration<
  TData = Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIntentAddMediaMutationKey() {
  return ['intent', '/intent/addMedia', 'POST'] as const
}

export function getPostIntentAddMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.addMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.intent.addMedia.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.intent.addMedia.post>[0]
      options: Parameters<typeof client.intent.addMedia.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntentAddMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intent.addMedia.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntentAddMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.addMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.intent.addMedia.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.intent.addMedia.post>[0]
          options: Parameters<typeof client.intent.addMedia.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntentAddMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIntentPlayMediaMutationKey() {
  return ['intent', '/intent/playMedia', 'POST'] as const
}

export function getPostIntentPlayMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.playMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.intent.playMedia.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.intent.playMedia.post>[0]
      options: Parameters<typeof client.intent.playMedia.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntentPlayMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intent.playMedia.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntentPlayMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.playMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.intent.playMedia.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.intent.playMedia.post>[0]
          options: Parameters<typeof client.intent.playMedia.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntentPlayMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIntentUpdateMediaAffinityMutationKey() {
  return ['intent', '/intent/updateMediaAffinity', 'POST'] as const
}

export function getPostIntentUpdateMediaAffinityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.intent.updateMediaAffinity.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.intent.updateMediaAffinity.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.intent.updateMediaAffinity.post>[0]
      options: Parameters<typeof client.intent.updateMediaAffinity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIntentUpdateMediaAffinityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.intent.updateMediaAffinity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIntentUpdateMediaAffinity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.intent.updateMediaAffinity.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.intent.updateMediaAffinity.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.intent.updateMediaAffinity.post>[0]
          options: Parameters<typeof client.intent.updateMediaAffinity.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIntentUpdateMediaAffinityMutationOptions<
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

export function getPostQueuesPlayMediaMutationKey() {
  return ['queues', '/queues/playMedia', 'POST'] as const
}

export function getPostQueuesPlayMediaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.playMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.queues.playMedia.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.queues.playMedia.post>[0]
      options: Parameters<typeof client.queues.playMedia.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesPlayMediaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues.playMedia.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesPlayMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.playMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.queues.playMedia.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.queues.playMedia.post>[0]
          options: Parameters<typeof client.queues.playMedia.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueuesPlayMediaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostQueuesUpdateActivityMutationKey() {
  return ['queues', '/queues/updateActivity', 'POST'] as const
}

export function getPostQueuesUpdateActivityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.updateActivity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.queues.updateActivity.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.queues.updateActivity.post>[0]
      options: Parameters<typeof client.queues.updateActivity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQueuesUpdateActivityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.queues.updateActivity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQueuesUpdateActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.updateActivity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.queues.updateActivity.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.queues.updateActivity.post>[0]
          options: Parameters<typeof client.queues.updateActivity.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQueuesUpdateActivityMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
