import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiAuthIntrospectQueryKey() {
  return ['api', '/api/auth/introspect'] as const
}

export function getApiAuthIntrospectQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.introspect.get>>['error'], null>,
>(options?: Parameters<typeof client.api.auth.introspect.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.auth.introspect.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAuthIntrospectQueryKey>
  >({
    queryKey: getApiAuthIntrospectQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.auth.introspect.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAuthIntrospect<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.auth.introspect.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.auth.introspect.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAuthIntrospectQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.auth.introspect.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAuthIntrospectQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostApiV1Itemusages<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.itemusages.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1ItemusagesMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostApiV1Signinattempts<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.signinattempts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostApiV1SigninattemptsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
