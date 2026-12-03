import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getV1alpha2Key() {
  return ['v1alpha2'] as const
}

export function getV1alpha2NameQueryKey(params: Parameters<typeof client.v1alpha2>[0]) {
  return ['v1alpha2', '/v1alpha2/{name}', params] as const
}

export function getV1alpha2NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha2>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha2NameQueryKey>
  >({
    queryKey: getV1alpha2NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1alpha2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1alpha2>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha2>['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1alpha2NameQueryOptions<TData, TError>(params(), clientOptions), ...query }
  })
}

export function getDeleteV1alpha2NameMutationKey() {
  return ['v1alpha2', '/v1alpha2/{name}', 'DELETE'] as const
}

export function getDeleteV1alpha2NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1alpha2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectDeleteV1alpha2Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1alpha2>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteV1alpha2NameMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getV1alpha2NameLocationsQueryKey(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha2>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha2', '/v1alpha2/{name}/locations', params, keyArgs] as const
}

export function getV1alpha2NameLocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha2>['locations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['locations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha2NameLocationsQueryKey>
  >({
    queryKey: getV1alpha2NameLocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha2(params)
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1alpha2NameLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['locations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1alpha2>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['locations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha2NameLocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha2>['locations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1alpha2NameLocationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}

export function getV1alpha2NameOperationsQueryKey(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha2>['operations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha2', '/v1alpha2/{name}/operations', params, keyArgs] as const
}

export function getV1alpha2NameOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['operations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha2>['operations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['operations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha2NameOperationsQueryKey>
  >({
    queryKey: getV1alpha2NameOperationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha2(params)
        .operations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function injectV1alpha2NameOperations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['operations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['operations']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1alpha2>[0],
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['operations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha2NameOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha2>['operations']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1alpha2NameOperationsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
}
