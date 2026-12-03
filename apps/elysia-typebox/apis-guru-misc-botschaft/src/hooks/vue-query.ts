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

export function getConfigQueryOptions(options?: Parameters<typeof client.config.get>[0]) {
  return {
    queryKey: getConfigQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConfig<
  TData = Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.config.get>>, { error: null }>['data'],
          ReturnType<typeof getConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConfigQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.config.get({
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

export function getDiscordQueryKey(options: Parameters<typeof client.discord.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['discord', '/discord', keyArgs] as const
}

export function getDiscordQueryOptions(options: Parameters<typeof client.discord.get>[0]) {
  return {
    queryKey: getDiscordQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.discord.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDiscord<
  TData = Extract<Awaited<ReturnType<typeof client.discord.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.discord.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.discord.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.discord.get>>, { error: null }>['data'],
          ReturnType<typeof getDiscordQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.discord.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDiscordQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.discord.get({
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

export function usePostDiscord<
  TError = Exclude<Awaited<ReturnType<typeof client.discord.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.discord.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.discord.post>[0]
            options?: Parameters<typeof client.discord.post>[1]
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
  const mutationDefaults = getPostDiscordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSlackQueryKey(options: Parameters<typeof client.slack.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['slack', '/slack', keyArgs] as const
}

export function getSlackQueryOptions(options: Parameters<typeof client.slack.get>[0]) {
  return {
    queryKey: getSlackQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.slack.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSlack<
  TData = Extract<Awaited<ReturnType<typeof client.slack.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.slack.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.slack.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.slack.get>>, { error: null }>['data'],
          ReturnType<typeof getSlackQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.slack.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSlackQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.slack.get({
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

export function usePostSlack<
  TError = Exclude<Awaited<ReturnType<typeof client.slack.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.slack.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.slack.post>[0]
            options?: Parameters<typeof client.slack.post>[1]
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
  const mutationDefaults = getPostSlackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSnsQueryKey(options?: Parameters<typeof client.sns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sns', '/sns', keyArgs] as const
}

export function getSnsQueryOptions(options?: Parameters<typeof client.sns.get>[0]) {
  return {
    queryKey: getSnsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSns<
  TData = Extract<Awaited<ReturnType<typeof client.sns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sns.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sns.get>>, { error: null }>['data'],
          ReturnType<typeof getSnsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.sns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSnsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sns.get({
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

export function usePostSns<
  TError = Exclude<Awaited<ReturnType<typeof client.sns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sns.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sns.post>[0]
            options?: Parameters<typeof client.sns.post>[1]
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
  const mutationDefaults = getPostSnsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTopicTopicNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.topic>[0]>,
  options?: Parameters<ReturnType<typeof client.topic>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['topic', '/topic/{topic_name}', toValue(params), keyArgs] as const
}

export function getTopicTopicNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.topic>[0]>,
  options?: Parameters<ReturnType<typeof client.topic>['get']>[0],
) {
  return {
    queryKey: computed(() => getTopicTopicNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .topic(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useTopicTopicName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.topic>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.topic>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getTopicTopicNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.topic>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getTopicTopicNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .topic(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getTwilioQueryKey(options: Parameters<typeof client.twilio.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['twilio', '/twilio', keyArgs] as const
}

export function getTwilioQueryOptions(options: Parameters<typeof client.twilio.get>[0]) {
  return {
    queryKey: getTwilioQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.twilio.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useTwilio<
  TData = Extract<Awaited<ReturnType<typeof client.twilio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.twilio.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.twilio.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.twilio.get>>, { error: null }>['data'],
          ReturnType<typeof getTwilioQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.twilio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getTwilioQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.twilio.get({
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

export function usePostTwilio<
  TError = Exclude<Awaited<ReturnType<typeof client.twilio.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.twilio.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.twilio.post>[0]
            options?: Parameters<typeof client.twilio.post>[1]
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
  const mutationDefaults = getPostTwilioMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
