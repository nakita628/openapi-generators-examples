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

export function getSmsKey() {
  return ['sms'] as const
}

export function getSmsMessagesQueryKey(options: Parameters<typeof client.sms.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sms', '/sms/messages', keyArgs] as const
}

export function getSmsMessagesQueryOptions(options: Parameters<typeof client.sms.messages.get>[0]) {
  return {
    queryKey: getSmsMessagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms.messages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useSmsMessages<
  TData = Extract<Awaited<ReturnType<typeof client.sms.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.messages.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.sms.messages.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.sms.messages.get>>, { error: null }>['data'],
          ReturnType<typeof getSmsMessagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sms.messages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getSmsMessagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms.messages.get({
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

export function getPostSmsMessagesMutationKey() {
  return ['sms', '/sms/messages', 'POST'] as const
}

export function getPostSmsMessagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sms.messages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sms.messages.post>[0]
      options: Parameters<typeof client.sms.messages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSmsMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSmsMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.messages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sms.messages.post>[0]
            options: Parameters<typeof client.sms.messages.post>[1]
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
  const mutationDefaults = getPostSmsMessagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSmsMessagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.messages>[0]>,
  options: Parameters<ReturnType<typeof client.sms.messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sms', '/sms/messages/{id}', toValue(params), keyArgs] as const
}

export function getSmsMessagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.messages>[0]>,
  options: Parameters<ReturnType<typeof client.sms.messages>['get']>[0],
) {
  return {
    queryKey: computed(() => getSmsMessagesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.sms
        .messages(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSmsMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.messages>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSmsMessagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sms.messages>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSmsMessagesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.sms
          .messages(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteSmsMessagesIdMutationKey() {
  return ['sms', '/sms/messages/{id}', 'DELETE'] as const
}

export function getDeleteSmsMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sms.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sms.messages>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sms.messages>['delete']>[0]
      options: Parameters<ReturnType<typeof client.sms.messages>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSmsMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.messages(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSmsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.messages>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.sms.messages>['delete']>[0]
            options: Parameters<ReturnType<typeof client.sms.messages>['delete']>[1]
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
  const mutationDefaults = getDeleteSmsMessagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchSmsMessagesIdMutationKey() {
  return ['sms', '/sms/messages/{id}', 'PATCH'] as const
}

export function getPatchSmsMessagesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sms.messages>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sms.messages>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sms.messages>['patch']>[0]
      options: Parameters<ReturnType<typeof client.sms.messages>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSmsMessagesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sms.messages(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSmsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sms.messages>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.messages>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sms.messages>['patch']>[0]
            options: Parameters<ReturnType<typeof client.sms.messages>['patch']>[1]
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
  const mutationDefaults = getPatchSmsMessagesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
