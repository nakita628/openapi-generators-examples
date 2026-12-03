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

export function getApiV1CheckIndexQueryKey() {
  return ['api', '/api/v1/check/'] as const
}

export function getApiV1CheckIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.check.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.check.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.check.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.check.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CheckIndexQueryKey>
  >({
    queryKey: getApiV1CheckIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.check.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1CheckIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.check.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.check.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.check.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1CheckIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.check.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1CheckIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ConfigurationLinkIndexQueryKey() {
  return ['api', '/api/v1/configuration-link/'] as const
}

export function getApiV1ConfigurationLinkIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['configuration-link']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['configuration-link']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.api.v1)['configuration-link']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.v1)['configuration-link']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ConfigurationLinkIndexQueryKey>
  >({
    queryKey: getApiV1ConfigurationLinkIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1['configuration-link'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ConfigurationLinkIndex<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.v1)['configuration-link']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.v1)['configuration-link']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.v1)['configuration-link']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ConfigurationLinkIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.api.v1)['configuration-link']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ConfigurationLinkIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiV1ExposedIndexQueryKey() {
  return ['api', '/api/v1/exposed/'] as const
}

export function getApiV1ExposedIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.exposed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.exposed.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.exposed.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.exposed.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ExposedIndexQueryKey>
  >({
    queryKey: getApiV1ExposedIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.exposed.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiV1ExposedIndex<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.exposed.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.exposed.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.v1.exposed.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiV1ExposedIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.exposed.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiV1ExposedIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiV1ExposedExposedAppActionIdExecuteIndexMutationKey() {
  return ['api', '/api/v1/exposed/{exposed_app_action_id}/execute/', 'POST'] as const
}

export function getPostApiV1ExposedExposedAppActionIdExecuteIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.exposed>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.exposed>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.exposed>['execute']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.exposed>['execute']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.exposed>['execute']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ExposedExposedAppActionIdExecuteIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.exposed(params).execute.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiV1ExposedExposedAppActionIdExecuteIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.exposed>['execute']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.v1.exposed>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.v1.exposed>['execute']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.v1.exposed>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.v1.exposed>['execute']['post']>[1]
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
    const mutationDefaults = getPostApiV1ExposedExposedAppActionIdExecuteIndexMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
