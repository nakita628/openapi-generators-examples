import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAuthIntrospectQueryKey() {
  return ['api', '/api/auth/introspect'] as const
}

export function getApiAuthIntrospectQueryOptions(
  options?: Parameters<typeof client.api.auth.introspect.get>[0],
) {
  return {
    queryKey: getApiAuthIntrospectQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.auth.introspect.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAuthIntrospect<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.introspect.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAuthIntrospectQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.introspect.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAuthIntrospectQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.auth.introspect.get({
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

export function getPostApiV1ItemusagesMutationKey() {
  return ['api', '/api/v1/itemusages', 'POST'] as const
}

export function getPostApiV1ItemusagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.itemusages.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.itemusages.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.itemusages.post>[0]
      options?: Parameters<typeof client.api.v1.itemusages.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ItemusagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.itemusages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Itemusages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.itemusages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.itemusages.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.itemusages.post>[0]
            options?: Parameters<typeof client.api.v1.itemusages.post>[1]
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
  const mutationDefaults = getPostApiV1ItemusagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostApiV1SigninattemptsMutationKey() {
  return ['api', '/api/v1/signinattempts', 'POST'] as const
}

export function getPostApiV1SigninattemptsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.signinattempts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.signinattempts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.signinattempts.post>[0]
      options?: Parameters<typeof client.api.v1.signinattempts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1SigninattemptsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.signinattempts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Signinattempts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.signinattempts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.v1.signinattempts.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.v1.signinattempts.post>[0]
            options?: Parameters<typeof client.api.v1.signinattempts.post>[1]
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
  const mutationDefaults = getPostApiV1SigninattemptsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
