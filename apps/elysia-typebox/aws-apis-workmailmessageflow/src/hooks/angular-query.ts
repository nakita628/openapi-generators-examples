import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getMessagesKey() {
  return ['messages'] as const
}

export function getMessagesMessageIdQueryKey(params: Parameters<typeof client.messages>[0]) {
  return ['messages', '/messages/{messageId}', params] as const
}

export function getMessagesMessageIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.messages>[0],
  options?: Parameters<ReturnType<typeof client.messages>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getMessagesMessageIdQueryKey>
  >({
    queryKey: getMessagesMessageIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .messages(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectMessagesMessageId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getMessagesMessageIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.messages>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMessagesMessageIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getPostMessagesMessageIdMutationKey() {
  return ['messages', '/messages/{messageId}', 'POST'] as const
}

export function getPostMessagesMessageIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.messages>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.messages>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.messages>['post']>[0]
      options?: Parameters<ReturnType<typeof client.messages>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMessagesMessageIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.messages(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostMessagesMessageId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.messages>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.messages>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.messages>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.messages>['post']>[0]
          options?: Parameters<ReturnType<typeof client.messages>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostMessagesMessageIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
