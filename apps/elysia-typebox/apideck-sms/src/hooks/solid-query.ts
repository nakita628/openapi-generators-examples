import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getSmsKey() {
  return ['sms'] as const
}

export function getSmsMessagesQueryKey(options: Parameters<typeof client.sms.messages.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sms', '/sms/messages', keyArgs] as const
}

export function getSmsMessagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.sms.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.messages.get>>['error'], null>,
>(options: Parameters<typeof client.sms.messages.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.sms.messages.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSmsMessagesQueryKey>
  >({
    queryKey: getSmsMessagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sms.messages.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSmsMessages<
  TData = Extract<Awaited<ReturnType<typeof client.sms.messages.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.sms.messages.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.sms.messages.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSmsMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.sms.messages.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSmsMessagesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostSmsMessages<
  TError = Exclude<Awaited<ReturnType<typeof client.sms.messages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sms.messages.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sms.messages.post>[0]
            options: Parameters<typeof client.sms.messages.post>[1]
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
    const mutationDefaults = getPostSmsMessagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSmsMessagesIdQueryKey(
  params: Parameters<typeof client.sms.messages>[0],
  options: Parameters<ReturnType<typeof client.sms.messages>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sms', '/sms/messages/{id}', params, keyArgs] as const
}

export function getSmsMessagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sms.messages>[0],
  options: Parameters<ReturnType<typeof client.sms.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSmsMessagesIdQueryKey>
  >({
    queryKey: getSmsMessagesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.sms
        .messages(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createSmsMessagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sms.messages>[0],
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sms.messages>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSmsMessagesIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sms.messages>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSmsMessagesIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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
>(params: Parameters<typeof client.sms.messages>[0]) {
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
      const { data, error } = await client.sms.messages(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteSmsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sms.messages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSmsMessagesIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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
>(params: Parameters<typeof client.sms.messages>[0]) {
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
      const { data, error } = await client.sms.messages(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchSmsMessagesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sms.messages>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sms.messages>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPatchSmsMessagesIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
