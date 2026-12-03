import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createConfiguration<
  TData = Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigurationQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.configuration.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConfigurationQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostIntentAddMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.addMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.intent.addMedia.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.intent.addMedia.post>[0]
            options: Parameters<typeof client.intent.addMedia.post>[1]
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
    const mutationDefaults = getPostIntentAddMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostIntentPlayMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.playMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.intent.playMedia.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.intent.playMedia.post>[0]
            options: Parameters<typeof client.intent.playMedia.post>[1]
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
    const mutationDefaults = getPostIntentPlayMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostIntentUpdateMediaAffinity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.intent.updateMediaAffinity.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIntentUpdateMediaAffinityMutationOptions<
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

export function createPostQueuesPlayMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.playMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.queues.playMedia.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.queues.playMedia.post>[0]
            options: Parameters<typeof client.queues.playMedia.post>[1]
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
    const mutationDefaults = getPostQueuesPlayMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostQueuesUpdateActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.updateActivity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueuesUpdateActivityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
