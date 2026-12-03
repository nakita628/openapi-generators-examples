import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getConfigKey() {
  return ['config'] as const
}

export function getDiscordKey() {
  return ['discord'] as const
}

export function getSlackKey() {
  return ['slack'] as const
}

export function getSnsKey() {
  return ['sns'] as const
}

export function getTopicKey() {
  return ['topic'] as const
}

export function getTwilioKey() {
  return ['twilio'] as const
}

export function getConfigQueryKey() {
  return ['config', '/config'] as const
}

export function getConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(options?: Parameters<typeof client.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getConfigQueryKey>
  >({
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getConfigQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getConfigQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getDiscordQueryKey(options: Parameters<typeof client.discord.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discord', '/discord', keyArgs] as const
}

export function getDiscordQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.discord.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discord.get>>['error'], null>,
>(options: Parameters<typeof client.discord.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.discord.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDiscordQueryKey>
  >({
    queryKey: getDiscordQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.discord.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createDiscord<
  TData = Extract<Awaited<ReturnType<typeof client.discord.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discord.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.discord.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getDiscordQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.discord.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getDiscordQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostDiscordMutationKey() {
  return ['discord', '/discord', 'POST'] as const
}

export function getPostDiscordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.discord.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.discord.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.discord.post>[0]
      options?: Parameters<typeof client.discord.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDiscordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.discord.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDiscord<
  TError = Exclude<Awaited<ReturnType<typeof client.discord.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.discord.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.discord.post>[0]
            options?: Parameters<typeof client.discord.post>[1]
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
    const mutationDefaults = getPostDiscordMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSlackQueryKey(options: Parameters<typeof client.slack.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['slack', '/slack', keyArgs] as const
}

export function getSlackQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.slack.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.slack.get>>['error'], null>,
>(options: Parameters<typeof client.slack.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.slack.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSlackQueryKey>
  >({
    queryKey: getSlackQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.slack.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSlack<
  TData = Extract<Awaited<ReturnType<typeof client.slack.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.slack.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.slack.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSlackQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.slack.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSlackQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSlackMutationKey() {
  return ['slack', '/slack', 'POST'] as const
}

export function getPostSlackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.slack.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.slack.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.slack.post>[0]
      options?: Parameters<typeof client.slack.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSlackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.slack.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSlack<
  TError = Exclude<Awaited<ReturnType<typeof client.slack.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.slack.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.slack.post>[0]
            options?: Parameters<typeof client.slack.post>[1]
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
    const mutationDefaults = getPostSlackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSnsQueryKey(options?: Parameters<typeof client.sns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sns', '/sns', keyArgs] as const
}

export function getSnsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sns.get>>['error'], null>,
>(options?: Parameters<typeof client.sns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSnsQueryKey>
  >({
    queryKey: getSnsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSns<
  TData = Extract<Awaited<ReturnType<typeof client.sns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sns.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sns.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSnsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sns.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSnsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSnsMutationKey() {
  return ['sns', '/sns', 'POST'] as const
}

export function getPostSnsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sns.post>[0]
      options?: Parameters<typeof client.sns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSnsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSns<
  TError = Exclude<Awaited<ReturnType<typeof client.sns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sns.post>[0]
            options?: Parameters<typeof client.sns.post>[1]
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
    const mutationDefaults = getPostSnsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getTopicTopicNameQueryKey(
  params: Parameters<typeof client.topic>[0],
  options?: Parameters<ReturnType<typeof client.topic>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['topic', '/topic/{topic_name}', params, keyArgs] as const
}

export function getTopicTopicNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.topic>[0],
  options?: Parameters<ReturnType<typeof client.topic>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTopicTopicNameQueryKey>
  >({
    queryKey: getTopicTopicNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .topic(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createTopicTopicName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.topic>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTopicTopicNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topic>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getTopicTopicNameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getTwilioQueryKey(options: Parameters<typeof client.twilio.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['twilio', '/twilio', keyArgs] as const
}

export function getTwilioQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.twilio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.twilio.get>>['error'], null>,
>(options: Parameters<typeof client.twilio.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.twilio.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTwilioQueryKey>
  >({
    queryKey: getTwilioQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.twilio.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTwilio<
  TData = Extract<Awaited<ReturnType<typeof client.twilio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.twilio.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.twilio.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getTwilioQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.twilio.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTwilioQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostTwilioMutationKey() {
  return ['twilio', '/twilio', 'POST'] as const
}

export function getPostTwilioMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.twilio.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.twilio.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.twilio.post>[0]
      options?: Parameters<typeof client.twilio.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTwilioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.twilio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTwilio<
  TError = Exclude<Awaited<ReturnType<typeof client.twilio.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.twilio.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.twilio.post>[0]
            options?: Parameters<typeof client.twilio.post>[1]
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
    const mutationDefaults = getPostTwilioMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
