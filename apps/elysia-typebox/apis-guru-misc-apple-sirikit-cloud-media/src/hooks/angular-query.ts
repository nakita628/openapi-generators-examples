import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectConfiguration<
  TData = Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.configuration.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<Awaited<ReturnType<typeof client.configuration.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.configuration.get>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getConfigurationQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectPostIntentAddMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.addMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIntentAddMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostIntentPlayMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.intent.playMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIntentPlayMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostIntentUpdateMediaAffinity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.intent.updateMediaAffinity.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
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
  })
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

export function injectPostQueuesPlayMedia<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.playMedia.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueuesPlayMediaMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostQueuesUpdateActivity<
  TError = Exclude<Awaited<ReturnType<typeof client.queues.updateActivity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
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
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostQueuesUpdateActivityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
