import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getV2ActorsQueryKey(options?: Parameters<typeof client.v2.actors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actors', keyArgs] as const
}

export function getV2ActorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actors.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.actors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsQueryKey>
  >({
    queryKey: getV2ActorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.actors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Actors<
  TData = Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.actors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ActorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Actors<
  TData = Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.actors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ActorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ActorsMutationKey() {
  return ['v2', '/v2/actors', 'POST'] as const
}

export function getPostV2ActorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actors.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.actors.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.actors.post>[0]
      options?: Parameters<typeof client.v2.actors.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Actors<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actors.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.actors.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.actors.post>[0]
          options?: Parameters<typeof client.v2.actors.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdQueryKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}', params] as const
}

export function getV2ActorsActorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdQueryKey>
  >({
    queryKey: getV2ActorsActorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ActorsActorIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ActorsActorIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2ActorsActorIdMutationKey() {
  return ['v2', '/v2/actors/{actorId}', 'PUT'] as const
}

export function getPutV2ActorsActorIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.actors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.actors>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.actors>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.actors>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.actors>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.actors>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorsActorIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdMutationKey() {
  return ['v2', '/v2/actors/{actorId}', 'DELETE'] as const
}

export function getDeleteV2ActorsActorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorsActorIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdVersionsQueryKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}/versions', params] as const
}

export function getV2ActorsActorIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdVersionsQueryKey>
  >({
    queryKey: getV2ActorsActorIdVersionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdVersionsMutationKey() {
  return ['v2', '/v2/actors/{actorId}/versions', 'POST'] as const
}

export function getPostV2ActorsActorIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdVersionsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdVersionsVersionNumberQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}', params, params2] as const
}

export function getV2ActorsActorIdVersionsVersionNumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdVersionsVersionNumberQueryKey>
  >({
    queryKey: getV2ActorsActorIdVersionsVersionNumberQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdVersionsVersionNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdVersionsVersionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdVersionsVersionNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdVersionsVersionNumber<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdVersionsVersionNumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdVersionsVersionNumberQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorsActorIdVersionsVersionNumberMutationKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}', 'PUT'] as const
}

export function getPutV2ActorsActorIdVersionsVersionNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdVersionsVersionNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).versions(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorIdVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorsActorIdVersionsVersionNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdVersionsVersionNumberMutationKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}', 'POST'] as const
}

export function getPostV2ActorsActorIdVersionsVersionNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdVersionsVersionNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).versions(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdVersionsVersionNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdVersionsVersionNumberMutationKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}', 'DELETE'] as const
}

export function getDeleteV2ActorsActorIdVersionsVersionNumberMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdVersionsVersionNumberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).versions(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorIdVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorsActorIdVersionsVersionNumberMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2ActorsActorIdVersionsVersionNumberBuildOnPushMutationKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}/build-on-push', 'PUT'] as const
}

export function getPutV2ActorsActorIdVersionsVersionNumberBuildOnPushMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdVersionsVersionNumberBuildOnPushMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .versions(params2)
        ['build-on-push'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorIdVersionsVersionNumberBuildOnPush<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorsActorIdVersionsVersionNumberBuildOnPushMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdVersionsVersionNumberEnvVarsQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}/env-vars', params, params2] as const
}

export function getV2ActorsActorIdVersionsVersionNumberEnvVarsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdVersionsVersionNumberEnvVarsQueryKey>
  >({
    queryKey: getV2ActorsActorIdVersionsVersionNumberEnvVarsQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .versions(params2)
        ['env-vars'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdVersionsVersionNumberEnvVars<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdVersionsVersionNumberEnvVarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdVersionsVersionNumberEnvVarsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdVersionsVersionNumberEnvVars<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdVersionsVersionNumberEnvVarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdVersionsVersionNumberEnvVarsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdVersionsVersionNumberEnvVarsMutationKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}/env-vars', 'POST'] as const
}

export function getPostV2ActorsActorIdVersionsVersionNumberEnvVarsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdVersionsVersionNumberEnvVarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .versions(params2)
        ['env-vars'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdVersionsVersionNumberEnvVars<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdVersionsVersionNumberEnvVarsMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
) {
  return [
    'v2',
    '/v2/actors/{actorId}/versions/{versionNumber}/env-vars/{envVarName}',
    params,
    params2,
    params3,
  ] as const
}

export function getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameQueryKey>
  >({
    queryKey: getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .versions(params2)
        ['env-vars'](params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/versions/{versionNumber}/env-vars/{envVarName}',
    'PUT',
  ] as const
}

export function getPutV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .versions(params2)
        ['env-vars'](params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/versions/{versionNumber}/env-vars/{envVarName}',
    'POST',
  ] as const
}

export function getPostV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .versions(params2)
        ['env-vars'](params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/versions/{versionNumber}/env-vars/{envVarName}',
    'DELETE',
  ] as const
}

export function getDeleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .versions(params2)
        ['env-vars'](params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdWebhooksQueryKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}/webhooks', params] as const
}

export function getV2ActorsActorIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdWebhooksQueryKey>
  >({
    queryKey: getV2ActorsActorIdWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdOauthConnectionsQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/oauth-connections', params] as const
}

export function getV2ActorsActorIdOauthConnectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdOauthConnectionsQueryKey>
  >({
    queryKey: getV2ActorsActorIdOauthConnectionsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        ['oauth-connections'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdOauthConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdOauthConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdOauthConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdOauthConnections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdOauthConnectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdOauthConnectionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdBuildsQueryKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}/builds', params] as const
}

export function getV2ActorsActorIdBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdBuildsQueryKey>
  >({
    queryKey: getV2ActorsActorIdBuildsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdBuildsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdBuildsMutationKey() {
  return ['v2', '/v2/actors/{actorId}/builds', 'POST'] as const
}

export function getPostV2ActorsActorIdBuildsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[0]
      options: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdBuildsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).builds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[0]
          options: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdBuildsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdBuildsDefaultQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/builds/default', params] as const
}

export function getV2ActorsActorIdBuildsDefaultQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['default']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdBuildsDefaultQueryKey>
  >({
    queryKey: getV2ActorsActorIdBuildsDefaultQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .builds.default.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdBuildsDefault<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdBuildsDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['default']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdBuildsDefaultQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdBuildsDefault<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdBuildsDefaultQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['default']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdBuildsDefaultQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdBuildsBuildIdOpenapiJsonQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/builds/{buildId}/openapi.json', params, params2] as const
}

export function getV2ActorsActorIdBuildsBuildIdOpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdBuildsBuildIdOpenapiJsonQueryKey>
  >({
    queryKey: getV2ActorsActorIdBuildsBuildIdOpenapiJsonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .builds(params2)
        ['openapi.json'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdBuildsBuildIdOpenapiJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdBuildsBuildIdOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdBuildsBuildIdOpenapiJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdBuildsBuildIdOpenapiJson<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdBuildsBuildIdOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdBuildsBuildIdOpenapiJsonQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdBuildsBuildIdQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/builds/{buildId}', params, params2] as const
}

export function getV2ActorsActorIdBuildsBuildIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdBuildsBuildIdQueryKey>
  >({
    queryKey: getV2ActorsActorIdBuildsBuildIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .builds(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdBuildsBuildIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdBuildsBuildIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdBuildsBuildIdAbortMutationKey() {
  return ['v2', '/v2/actors/{actorId}/builds/{buildId}/abort', 'POST'] as const
}

export function getPostV2ActorsActorIdBuildsBuildIdAbortMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdBuildsBuildIdAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .builds(params2)
        .abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdBuildsBuildIdAbort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdBuildsBuildIdAbortMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsQueryKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}/runs', params] as const
}

export function getV2ActorsActorIdRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunSyncQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actors/{actorId}/run-sync', params, keyArgs] as const
}

export function getV2ActorsActorIdRunSyncQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunSyncQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunSyncQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        ['run-sync'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunSync<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunSyncQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunSync<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunSyncQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunSyncMutationKey() {
  return ['v2', '/v2/actors/{actorId}/run-sync', 'POST'] as const
}

export function getPostV2ActorsActorIdRunSyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params)['run-sync'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunSyncMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunSyncGetDatasetItemsQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actors/{actorId}/run-sync-get-dataset-items', params, keyArgs] as const
}

export function getV2ActorsActorIdRunSyncGetDatasetItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunSyncGetDatasetItemsQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunSyncGetDatasetItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        ['run-sync-get-dataset-items'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunSyncGetDatasetItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunSyncGetDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunSyncGetDatasetItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunSyncGetDatasetItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunSyncGetDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunSyncGetDatasetItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunSyncGetDatasetItemsMutationKey() {
  return ['v2', '/v2/actors/{actorId}/run-sync-get-dataset-items', 'POST'] as const
}

export function getPostV2ActorsActorIdRunSyncGetDatasetItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunSyncGetDatasetItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        ['run-sync-get-dataset-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunSyncGetDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunSyncGetDatasetItemsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdValidateInputMutationKey() {
  return ['v2', '/v2/actors/{actorId}/validate-input', 'POST'] as const
}

export function getPostV2ActorsActorIdValidateInputMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['validate-input']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['validate-input']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdValidateInputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params)['validate-input'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdValidateInput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['validate-input']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['validate-input']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdValidateInputMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsRunIdResurrectMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/{runId}/resurrect', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsRunIdResurrectMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsRunIdResurrectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs(params2)
        .resurrect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsRunIdResurrect<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsRunIdResurrectMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actors/{actorId}/runs/last', params, keyArgs] as const
}

export function getV2ActorsActorIdRunsLastQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastDatasetQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset', params] as const
}

export function getV2ActorsActorIdRunsLastDatasetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastDatasetQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastDatasetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last.dataset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastDatasetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastDatasetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorsActorIdRunsLastDatasetMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset', 'PUT'] as const
}

export function getPutV2ActorsActorIdRunsLastDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdRunsLastDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).runs.last.dataset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorsActorIdRunsLastDatasetMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdRunsLastDatasetMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset', 'DELETE'] as const
}

export function getDeleteV2ActorsActorIdRunsLastDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdRunsLastDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).runs.last.dataset.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorsActorIdRunsLastDatasetMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastDatasetItemsQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset/items', params] as const
}

export function getV2ActorsActorIdRunsLastDatasetItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastDatasetItemsQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastDatasetItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last.dataset.items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastDatasetItems<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastDatasetItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastDatasetItems<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastDatasetItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsLastDatasetItemsMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset/items', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsLastDatasetItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsLastDatasetItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last.dataset.items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsLastDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsLastDatasetItemsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastDatasetStatisticsQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset/statistics', params] as const
}

export function getV2ActorsActorIdRunsLastDatasetStatisticsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastDatasetStatisticsQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastDatasetStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last.dataset.statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastDatasetStatistics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastDatasetStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastDatasetStatisticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastDatasetStatistics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastDatasetStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastDatasetStatisticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastKeyValueStoreQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store', params] as const
}

export function getV2ActorsActorIdRunsLastKeyValueStoreQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastKeyValueStoreQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['key-value-store'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastKeyValueStore<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastKeyValueStoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastKeyValueStore<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastKeyValueStoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorsActorIdRunsLastKeyValueStoreMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store', 'PUT'] as const
}

export function getPutV2ActorsActorIdRunsLastKeyValueStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdRunsLastKeyValueStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['key-value-store'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorsActorIdRunsLastKeyValueStoreMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdRunsLastKeyValueStoreMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store', 'DELETE'] as const
}

export function getDeleteV2ActorsActorIdRunsLastKeyValueStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdRunsLastKeyValueStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['key-value-store'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorsActorIdRunsLastKeyValueStoreMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastKeyValueStoreKeysQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store/keys', params] as const
}

export function getV2ActorsActorIdRunsLastKeyValueStoreKeysQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreKeysQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastKeyValueStoreKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['key-value-store'].keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastKeyValueStoreKeys<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastKeyValueStoreKeysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastKeyValueStoreKeys<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastKeyValueStoreKeysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastKeyValueStoreRecordsQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store/records', params] as const
}

export function getV2ActorsActorIdRunsLastKeyValueStoreRecordsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreRecordsQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastKeyValueStoreRecordsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['key-value-store'].records.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastKeyValueStoreRecords<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['key-value-store']['records']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastKeyValueStoreRecordsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastKeyValueStoreRecords<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['key-value-store']['records']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastKeyValueStoreRecordsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/key-value-store/records/{recordKey}',
    params,
    params2,
  ] as const
}

export function getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['key-value-store'].records(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/key-value-store/records/{recordKey}',
    'PUT',
  ] as const
}

export function getPutV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['key-value-store'].records(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/key-value-store/records/{recordKey}',
    'POST',
  ] as const
}

export function getPostV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['key-value-store'].records(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/key-value-store/records/{recordKey}',
    'DELETE',
  ] as const
}

export function getDeleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['key-value-store'].records(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastRequestQueueQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue', params] as const
}

export function getV2ActorsActorIdRunsLastRequestQueueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastRequestQueueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastRequestQueue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastRequestQueueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastRequestQueue<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastRequestQueueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorsActorIdRunsLastRequestQueueMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue', 'PUT'] as const
}

export function getPutV2ActorsActorIdRunsLastRequestQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdRunsLastRequestQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorsActorIdRunsLastRequestQueueMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue', 'DELETE'] as const
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdRunsLastRequestQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorsActorIdRunsLastRequestQueueMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastRequestQueueRequestsQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests', params] as const
}

export function getV2ActorsActorIdRunsLastRequestQueueRequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueRequestsQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastRequestQueueRequestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests.get({
          ...options,
          fetch: { ...options?.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastRequestQueueRequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastRequestQueueRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastRequestQueueRequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastRequestQueueRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsLastRequestQueueRequestsMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsLastRequestQueueRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsLastRequestQueueRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsLastRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsLastRequestQueueRequestsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsLastRequestQueueRequestsBatchMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests/batch', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsLastRequestQueueRequestsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsLastRequestQueueRequestsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsLastRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsLastRequestQueueRequestsBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsBatchMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests/batch', 'DELETE'] as const
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorIdRunsLastRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['batch']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['batch']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['batch']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsLastRequestQueueRequestsUnlockMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests/unlock', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsLastRequestQueueRequestsUnlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['unlock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsLastRequestQueueRequestsUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests.unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsLastRequestQueueRequestsUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['unlock']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['unlock']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['unlock']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsLastRequestQueueRequestsUnlockMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}',
    params,
    params2,
  ] as const
}

export function getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastRequestQueueRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastRequestQueueRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}', 'PUT'] as const
}

export function getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdMutationKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}',
    'DELETE',
  ] as const
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockMutationKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}/lock',
    'PUT',
  ] as const
}

export function getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests(params2)
        .lock.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['lock']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['lock']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['lock']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockMutationKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}/lock',
    'DELETE',
  ] as const
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].requests(params2)
        .lock.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['lock']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['lock']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['lock']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastRequestQueueHeadQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/head', params] as const
}

export function getV2ActorsActorIdRunsLastRequestQueueHeadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueHeadQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastRequestQueueHeadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].head.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastRequestQueueHead<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueHeadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastRequestQueueHeadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastRequestQueueHead<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastRequestQueueHeadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastRequestQueueHeadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsLastRequestQueueHeadLockMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/head/lock', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsLastRequestQueueHeadLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['lock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['head']['lock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['lock']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['lock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsLastRequestQueueHeadLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last['request-queue'].head.lock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsLastRequestQueueHeadLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['lock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['head']['lock']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['head']['lock']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['head']['lock']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsLastRequestQueueHeadLockMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsLastLogQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/log', params] as const
}

export function getV2ActorsActorIdRunsLastLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsLastLogQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsLastLogQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs.last.log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsLastLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsLastLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsLastLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsLastLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsLastLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsLastAbortMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/abort', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsLastAbortMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsLastAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).runs.last.abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsLastAbort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsLastAbortMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsLastMetamorphMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/metamorph', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsLastMetamorphMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsLastMetamorphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).runs.last.metamorph.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsLastMetamorph<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsLastMetamorphMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsLastRebootMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/reboot', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsLastRebootMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.actors>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsLastRebootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).runs.last.reboot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsLastReboot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsLastRebootMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorsActorIdRunsRunIdQueryKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/{runId}', params, params2] as const
}

export function getV2ActorsActorIdRunsRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorsActorIdRunsRunIdQueryKey>
  >({
    queryKey: getV2ActorsActorIdRunsRunIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorsActorIdRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorsActorIdRunsRunIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorsActorIdRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorsActorIdRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorsActorIdRunsRunIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsRunIdAbortMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/{runId}/abort', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsRunIdAbortMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsRunIdAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.actors(params).runs(params2).abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsRunIdAbort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsRunIdAbortMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorsActorIdRunsRunIdMetamorphMutationKey() {
  return ['v2', '/v2/actors/{actorId}/runs/{runId}/metamorph', 'POST'] as const
}

export function getPostV2ActorsActorIdRunsRunIdMetamorphMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorsActorIdRunsRunIdMetamorphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .actors(params)
        .runs(params2)
        .metamorph.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorsActorIdRunsRunIdMetamorph<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorsActorIdRunsRunIdMetamorphMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksQueryKey() {
  return ['v2', '/v2/actor-tasks'] as const
}

export function getV2ActorTasksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['actor-tasks']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksQueryKey>
  >({
    queryKey: getV2ActorTasksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['actor-tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ActorTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ActorTasks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['actor-tasks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ActorTasksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ActorTasksMutationKey() {
  return ['v2', '/v2/actor-tasks', 'POST'] as const
}

export function getPostV2ActorTasksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['actor-tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['actor-tasks']['post']>[0]
      options?: Parameters<(typeof client.v2)['actor-tasks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['actor-tasks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['actor-tasks']['post']>[0]
          options?: Parameters<(typeof client.v2)['actor-tasks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorTasksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}', params] as const
}

export function getV2ActorTasksActorTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorTasksActorTaskIdMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}', 'PUT'] as const
}

export function getPutV2ActorTasksActorTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorTasksActorTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorTasksActorTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorTasksActorTaskIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorTasksActorTaskIdMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}', 'DELETE'] as const
}

export function getDeleteV2ActorTasksActorTaskIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorTasksActorTaskIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorTasksActorTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorTasksActorTaskIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdInputQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/input', params] as const
}

export function getV2ActorTasksActorTaskIdInputQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdInputQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdInputQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).input.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdInput<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdInputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdInputQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdInput<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdInputQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdInputQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorTasksActorTaskIdInputMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/input', 'PUT'] as const
}

export function getPutV2ActorTasksActorTaskIdInputMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorTasksActorTaskIdInputMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).input.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorTasksActorTaskIdInput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorTasksActorTaskIdInputMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdWebhooksQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/webhooks', params] as const
}

export function getV2ActorTasksActorTaskIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdWebhooksQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdWebhooksQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs', params] as const
}

export function getV2ActorTasksActorTaskIdRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRuns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs', 'POST'] as const
}

export function getPostV2ActorTasksActorTaskIdRunsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorTasksActorTaskIdRunsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunSyncQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/run-sync', params] as const
}

export function getV2ActorTasksActorTaskIdRunSyncQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunSyncQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunSyncQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params)['run-sync'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunSync<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunSyncQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunSync<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunSyncQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunSyncQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunSyncMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/run-sync', 'POST'] as const
}

export function getPostV2ActorTasksActorTaskIdRunSyncMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunSyncMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params)['run-sync'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorTasksActorTaskIdRunSyncMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/run-sync-get-dataset-items', params] as const
}

export function getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params)[
        'run-sync-get-dataset-items'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunSyncGetDatasetItems<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunSyncGetDatasetItems<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunSyncGetDatasetItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunSyncGetDatasetItemsMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/run-sync-get-dataset-items', 'POST'] as const
}

export function getPostV2ActorTasksActorTaskIdRunSyncGetDatasetItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunSyncGetDatasetItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params)[
        'run-sync-get-dataset-items'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunSyncGetDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorTasksActorTaskIdRunSyncGetDatasetItemsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLast<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastLogQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/log', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastLogQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastLogQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastLogQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastLog<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastLog<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsLastAbortMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/abort', 'POST'] as const
}

export function getPostV2ActorTasksActorTaskIdRunsLastAbortMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsLastAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.abort.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunsLastAbort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorTasksActorTaskIdRunsLastAbortMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsLastMetamorphMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/metamorph', 'POST'] as const
}

export function getPostV2ActorTasksActorTaskIdRunsLastMetamorphMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsLastMetamorphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.metamorph.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunsLastMetamorph<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorTasksActorTaskIdRunsLastMetamorphMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsLastRebootMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/reboot', 'POST'] as const
}

export function getPostV2ActorTasksActorTaskIdRunsLastRebootMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsLastRebootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.reboot.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunsLastReboot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorTasksActorTaskIdRunsLastRebootMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastDatasetQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastDatasetQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastDatasetQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastDatasetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastDataset<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastDatasetQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastDataset<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastDatasetQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorTasksActorTaskIdRunsLastDatasetMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset', 'PUT'] as const
}

export function getPutV2ActorTasksActorTaskIdRunsLastDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorTasksActorTaskIdRunsLastDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.dataset.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorTasksActorTaskIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorTasksActorTaskIdRunsLastDatasetMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastDatasetMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset', 'DELETE'] as const
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastDatasetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorTasksActorTaskIdRunsLastDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.dataset.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorTasksActorTaskIdRunsLastDatasetMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastDatasetItemsQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset/items', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastDatasetItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastDatasetItemsQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastDatasetItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.dataset.items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastDatasetItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['dataset']['items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastDatasetItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastDatasetItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['dataset']['items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastDatasetItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsLastDatasetItemsMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset/items', 'POST'] as const
}

export function getPostV2ActorTasksActorTaskIdRunsLastDatasetItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsLastDatasetItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last.dataset.items.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunsLastDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['dataset']['items']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['dataset']['items']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['dataset']['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorTasksActorTaskIdRunsLastDatasetItemsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset/statistics', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['dataset']['statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['statistics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['dataset']['statistics']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](
        params,
      ).runs.last.dataset.statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastDatasetStatistics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['dataset']['statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['dataset']['statistics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['statistics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastDatasetStatistics<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['dataset']['statistics']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['dataset']['statistics']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['statistics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastDatasetStatisticsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastKeyValueStoreQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastKeyValueStoreQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastKeyValueStoreQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'key-value-store'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastKeyValueStore<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastKeyValueStoreQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastKeyValueStore<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastKeyValueStoreQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store', 'PUT'] as const
}

export function getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'key-value-store'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorTasksActorTaskIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store', 'DELETE'] as const
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'key-value-store'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/keys', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['keys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['keys']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['keys']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'key-value-store'
      ].keys.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeys<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['keys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['keys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['key-value-store']['keys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeys<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['keys']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['keys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['key-value-store']['keys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['records']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.v2)['actor-tasks']
    >['runs']['last']['key-value-store']['records']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'key-value-store'
      ].records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecords<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['records']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['key-value-store']['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecords<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['records']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['key-value-store']['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records/{recordKey}',
    params,
    params2,
  ] as const
}

export function getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params)
        .runs.last['key-value-store'].records(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records/{recordKey}',
    'PUT',
  ] as const
}

export function getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params)
        .runs.last['key-value-store'].records(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records/{recordKey}',
    'POST',
  ] as const
}

export function getPostV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params)
        .runs.last['key-value-store'].records(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records/{recordKey}',
    'DELETE',
  ] as const
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params)
        .runs.last['key-value-store'].records(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastRequestQueueQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastRequestQueueQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastRequestQueueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last['request-queue'].get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastRequestQueue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastRequestQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastRequestQueue<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastRequestQueueQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorTasksActorTaskIdRunsLastRequestQueueMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue', 'PUT'] as const
}

export function getPutV2ActorTasksActorTaskIdRunsLastRequestQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorTasksActorTaskIdRunsLastRequestQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last['request-queue'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorTasksActorTaskIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorTasksActorTaskIdRunsLastRequestQueueMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue', 'DELETE'] as const
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'request-queue'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/head', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['head']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['head']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'request-queue'
      ].head.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastRequestQueueHead<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['head']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['head']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastRequestQueueHead<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['head']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['head']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastRequestQueueHeadQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLockMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/head/lock', 'POST'] as const
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['lock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['head']['lock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['lock']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['lock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'request-queue'
      ].head.lock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['lock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['head']['lock']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['head']['lock']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['head']['lock']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLockMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests', params] as const
}

export function getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: Parameters<
    ReturnType<
      (typeof client.v2)['actor-tasks']
    >['runs']['last']['request-queue']['requests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'request-queue'
      ].requests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastRequestQueueRequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['request-queue']['requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastRequestQueueRequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['request-queue']['requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsMutationKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests', 'POST'] as const
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'request-queue'
      ].requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunsLastRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/batch',
    'POST',
  ] as const
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'request-queue'
      ].requests.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/batch',
    'DELETE',
  ] as const
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'request-queue'
      ].requests.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['batch']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['batch']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['batch']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlockMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/unlock',
    'POST',
  ] as const
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-tasks']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['unlock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params).runs.last[
        'request-queue'
      ].requests.unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['unlock']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['unlock']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['unlock']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlockMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdQueryKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}',
    params,
    params2,
  ] as const
}

export function getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdQueryKey>
  >({
    queryKey: getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-tasks'](params)
        .runs.last['request-queue'].requests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}',
    'PUT',
  ] as const
}

export function getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params)
        .runs.last['request-queue'].requests(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}',
    'DELETE',
  ] as const
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params)
        .runs.last['request-queue'].requests(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}/lock',
    'PUT',
  ] as const
}

export function getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params)
        .runs.last['request-queue'].requests(params2)
        .lock.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['lock']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['lock']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['lock']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockMutationKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}/lock',
    'DELETE',
  ] as const
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-tasks'](params)
        .runs.last['request-queue'].requests(params2)
        .lock.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['lock']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['lock']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['lock']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsQueryKey(
  options?: Parameters<(typeof client.v2)['actor-runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actor-runs', keyArgs] as const
}

export function getV2ActorRunsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['actor-runs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsQueryKey>
  >({
    queryKey: getV2ActorRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['actor-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ActorRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ActorRuns<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['actor-runs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ActorRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ActorRunsRunIdQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actor-runs/{runId}', params, keyArgs] as const
}

export function getV2ActorRunsRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ActorRunsRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ActorRunsRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2ActorRunsRunIdMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}', 'PUT'] as const
}

export function getPutV2ActorRunsRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorRunsRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorRunsRunIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorRunsRunIdMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}', 'DELETE'] as const
}

export function getDeleteV2ActorRunsRunIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorRunsRunIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorRunsRunIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdAbortMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/abort', 'POST'] as const
}

export function getPostV2ActorRunsRunIdAbortMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdAbortMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdMetamorphMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/metamorph', 'POST'] as const
}

export function getPostV2ActorRunsRunIdMetamorphMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdMetamorphMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).metamorph.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdMetamorph<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdMetamorphMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdRebootMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/reboot', 'POST'] as const
}

export function getPostV2ActorRunsRunIdRebootMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdRebootMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).reboot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdReboot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdRebootMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdResurrectMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/resurrect', 'POST'] as const
}

export function getPostV2ActorRunsRunIdResurrectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdResurrectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).resurrect.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdResurrect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdResurrectMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdChargeMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/charge', 'POST'] as const
}

export function getPostV2ActorRunsRunIdChargeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[0]
      options: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdChargeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).charge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdCharge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[0]
          options: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdChargeMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdDatasetQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/dataset', params] as const
}

export function getV2ActorRunsRunIdDatasetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdDatasetQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdDatasetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params).dataset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdDatasetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdDataset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdDatasetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdDatasetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorRunsRunIdDatasetMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/dataset', 'PUT'] as const
}

export function getPutV2ActorRunsRunIdDatasetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorRunsRunIdDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).dataset.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorRunsRunIdDataset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorRunsRunIdDatasetMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorRunsRunIdDatasetMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/dataset', 'DELETE'] as const
}

export function getDeleteV2ActorRunsRunIdDatasetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorRunsRunIdDatasetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).dataset.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorRunsRunIdDataset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorRunsRunIdDatasetMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdDatasetItemsQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/dataset/items', params] as const
}

export function getV2ActorRunsRunIdDatasetItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdDatasetItemsQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdDatasetItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params).dataset.items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdDatasetItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdDatasetItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdDatasetItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdDatasetItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdDatasetItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdDatasetItemsMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/dataset/items', 'POST'] as const
}

export function getPostV2ActorRunsRunIdDatasetItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdDatasetItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params).dataset.items.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdDatasetItemsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdDatasetStatisticsQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/dataset/statistics', params] as const
}

export function getV2ActorRunsRunIdDatasetStatisticsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdDatasetStatisticsQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdDatasetStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params).dataset.statistics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdDatasetStatistics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdDatasetStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdDatasetStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdDatasetStatistics<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdDatasetStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdDatasetStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdKeyValueStoreQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store', params] as const
}

export function getV2ActorRunsRunIdKeyValueStoreQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdKeyValueStoreQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params)['key-value-store'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdKeyValueStore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdKeyValueStoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdKeyValueStore<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdKeyValueStoreQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorRunsRunIdKeyValueStoreMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store', 'PUT'] as const
}

export function getPutV2ActorRunsRunIdKeyValueStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorRunsRunIdKeyValueStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)['key-value-store'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorRunsRunIdKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorRunsRunIdKeyValueStoreMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorRunsRunIdKeyValueStoreMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store', 'DELETE'] as const
}

export function getDeleteV2ActorRunsRunIdKeyValueStoreMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorRunsRunIdKeyValueStoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)['key-value-store'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorRunsRunIdKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorRunsRunIdKeyValueStoreMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdKeyValueStoreKeysQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/keys', params] as const
}

export function getV2ActorRunsRunIdKeyValueStoreKeysQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreKeysQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdKeyValueStoreKeysQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params)['key-value-store'].keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdKeyValueStoreKeys<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdKeyValueStoreKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdKeyValueStoreKeys<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdKeyValueStoreKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdKeyValueStoreRecordsQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/records', params] as const
}

export function getV2ActorRunsRunIdKeyValueStoreRecordsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreRecordsQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdKeyValueStoreRecordsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params)['key-value-store'].records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdKeyValueStoreRecords<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdKeyValueStoreRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdKeyValueStoreRecords<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdKeyValueStoreRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
) {
  return [
    'v2',
    '/v2/actor-runs/{runId}/key-value-store/records/{recordKey}',
    params,
    params2,
  ] as const
}

export function getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params)
        ['key-value-store'].records(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/records/{recordKey}', 'PUT'] as const
}

export function getPutV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)
        ['key-value-store'].records(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/records/{recordKey}', 'POST'] as const
}

export function getPostV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)
        ['key-value-store'].records(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/records/{recordKey}', 'DELETE'] as const
}

export function getDeleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)
        ['key-value-store'].records(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdRequestQueueQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/request-queue', params] as const
}

export function getV2ActorRunsRunIdRequestQueueQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdRequestQueueQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdRequestQueueQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params)['request-queue'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdRequestQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdRequestQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdRequestQueueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdRequestQueue<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdRequestQueueQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdRequestQueueQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorRunsRunIdRequestQueueMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue', 'PUT'] as const
}

export function getPutV2ActorRunsRunIdRequestQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorRunsRunIdRequestQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)['request-queue'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorRunsRunIdRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorRunsRunIdRequestQueueMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorRunsRunIdRequestQueueMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue', 'DELETE'] as const
}

export function getDeleteV2ActorRunsRunIdRequestQueueMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorRunsRunIdRequestQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)['request-queue'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorRunsRunIdRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorRunsRunIdRequestQueueMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdRequestQueueRequestsQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests', params] as const
}

export function getV2ActorRunsRunIdRequestQueueRequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdRequestQueueRequestsQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdRequestQueueRequestsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params)['request-queue'].requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdRequestQueueRequests<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdRequestQueueRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdRequestQueueRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdRequestQueueRequests<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdRequestQueueRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdRequestQueueRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdRequestQueueRequestsMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests', 'POST'] as const
}

export function getPostV2ActorRunsRunIdRequestQueueRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdRequestQueueRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)['request-queue'].requests.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdRequestQueueRequestsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdRequestQueueRequestsBatchMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/batch', 'POST'] as const
}

export function getPostV2ActorRunsRunIdRequestQueueRequestsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdRequestQueueRequestsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)[
        'request-queue'
      ].requests.batch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-runs']
              >['request-queue']['requests']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdRequestQueueRequestsBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorRunsRunIdRequestQueueRequestsBatchMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/batch', 'DELETE'] as const
}

export function getDeleteV2ActorRunsRunIdRequestQueueRequestsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['batch']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorRunsRunIdRequestQueueRequestsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)[
        'request-queue'
      ].requests.batch.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorRunsRunIdRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-runs']
              >['request-queue']['requests']['batch']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['batch']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['batch']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorRunsRunIdRequestQueueRequestsBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdRequestQueueRequestsUnlockMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/unlock', 'POST'] as const
}

export function getPostV2ActorRunsRunIdRequestQueueRequestsUnlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['unlock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['unlock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['unlock']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['unlock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdRequestQueueRequestsUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)[
        'request-queue'
      ].requests.unlock.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdRequestQueueRequestsUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['unlock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-runs']
              >['request-queue']['requests']['unlock']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['unlock']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['unlock']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdRequestQueueRequestsUnlockMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdRequestQueueRequestsRequestIdQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
) {
  return [
    'v2',
    '/v2/actor-runs/{runId}/request-queue/requests/{requestId}',
    params,
    params2,
  ] as const
}

export function getV2ActorRunsRunIdRequestQueueRequestsRequestIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdRequestQueueRequestsRequestIdQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdRequestQueueRequestsRequestIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params)
        ['request-queue'].requests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdRequestQueueRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdRequestQueueRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdRequestQueueRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdRequestQueueRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdRequestQueueRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdRequestQueueRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/{requestId}', 'PUT'] as const
}

export function getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)
        ['request-queue'].requests(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorRunsRunIdRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/{requestId}', 'DELETE'] as const
}

export function getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)
        ['request-queue'].requests(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorRunsRunIdRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdLockMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/{requestId}/lock', 'PUT'] as const
}

export function getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)
        ['request-queue'].requests(params2)
        .lock.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2ActorRunsRunIdRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['lock']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['lock']['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['lock']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdLockMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLockMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/{requestId}/lock', 'DELETE'] as const
}

export function getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)
        ['request-queue'].requests(params2)
        .lock.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['lock']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['lock']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['lock']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLockMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdRequestQueueHeadQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/head', params] as const
}

export function getV2ActorRunsRunIdRequestQueueHeadQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdRequestQueueHeadQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdRequestQueueHeadQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params)['request-queue'].head.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdRequestQueueHead<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdRequestQueueHeadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdRequestQueueHeadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdRequestQueueHead<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdRequestQueueHeadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdRequestQueueHeadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ActorRunsRunIdRequestQueueHeadLockMutationKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/head/lock', 'POST'] as const
}

export function getPostV2ActorRunsRunIdRequestQueueHeadLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-runs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorRunsRunIdRequestQueueHeadLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-runs'](params)['request-queue'].head.lock.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorRunsRunIdRequestQueueHeadLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorRunsRunIdRequestQueueHeadLockMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorRunsRunIdLogQueryKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/log', params] as const
}

export function getV2ActorRunsRunIdLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorRunsRunIdLogQueryKey>
  >({
    queryKey: getV2ActorRunsRunIdLogQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-runs'](params).log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorRunsRunIdLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorRunsRunIdLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorRunsRunIdLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorRunsRunIdLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorRunsRunIdLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorBuildsQueryKey() {
  return ['v2', '/v2/actor-builds'] as const
}

export function getV2ActorBuildsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['actor-builds']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorBuildsQueryKey>
  >({
    queryKey: getV2ActorBuildsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-builds'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorBuilds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['actor-builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ActorBuildsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ActorBuilds<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorBuildsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['actor-builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ActorBuildsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ActorBuildsBuildIdQueryKey(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actor-builds/{buildId}', params, keyArgs] as const
}

export function getV2ActorBuildsBuildIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorBuildsBuildIdQueryKey>
  >({
    queryKey: getV2ActorBuildsBuildIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-builds'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorBuildsBuildIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorBuildsBuildId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorBuildsBuildIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorBuildsBuildIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2ActorBuildsBuildIdMutationKey() {
  return ['v2', '/v2/actor-builds/{buildId}', 'DELETE'] as const
}

export function getDeleteV2ActorBuildsBuildIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-builds']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ActorBuildsBuildIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-builds'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ActorBuildsBuildId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2ActorBuildsBuildIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ActorBuildsBuildIdAbortMutationKey() {
  return ['v2', '/v2/actor-builds/{buildId}/abort', 'POST'] as const
}

export function getPostV2ActorBuildsBuildIdAbortMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['actor-builds']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ActorBuildsBuildIdAbortMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['actor-builds'](params).abort.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ActorBuildsBuildIdAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ActorBuildsBuildIdAbortMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ActorBuildsBuildIdLogQueryKey(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
) {
  return ['v2', '/v2/actor-builds/{buildId}/log', params] as const
}

export function getV2ActorBuildsBuildIdLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorBuildsBuildIdLogQueryKey>
  >({
    queryKey: getV2ActorBuildsBuildIdLogQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-builds'](params).log.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorBuildsBuildIdLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorBuildsBuildIdLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorBuildsBuildIdLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorBuildsBuildIdLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorBuildsBuildIdLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorBuildsBuildIdLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorBuildsBuildIdOpenapiJsonQueryKey(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
) {
  return ['v2', '/v2/actor-builds/{buildId}/openapi.json', params] as const
}

export function getV2ActorBuildsBuildIdOpenapiJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorBuildsBuildIdOpenapiJsonQueryKey>
  >({
    queryKey: getV2ActorBuildsBuildIdOpenapiJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-builds'](params)['openapi.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorBuildsBuildIdOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorBuildsBuildIdOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorBuildsBuildIdOpenapiJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorBuildsBuildIdOpenapiJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorBuildsBuildIdOpenapiJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorBuildsBuildIdOpenapiJsonQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorOauthAccountsConnectionIdAccountsQueryKey(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
) {
  return ['v2', '/v2/actor-oauth-accounts/{connectionId}/accounts', params] as const
}

export function getV2ActorOauthAccountsConnectionIdAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorOauthAccountsConnectionIdAccountsQueryKey>
  >({
    queryKey: getV2ActorOauthAccountsConnectionIdAccountsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-oauth-accounts'](params).accounts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorOauthAccountsConnectionIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorOauthAccountsConnectionIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorOauthAccountsConnectionIdAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorOauthAccountsConnectionIdAccounts<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorOauthAccountsConnectionIdAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorOauthAccountsConnectionIdAccountsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ActorOauthAccountsAccountIdQueryKey(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
) {
  return ['v2', '/v2/actor-oauth-accounts/{accountId}', params] as const
}

export function getV2ActorOauthAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ActorOauthAccountsAccountIdQueryKey>
  >({
    queryKey: getV2ActorOauthAccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['actor-oauth-accounts'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ActorOauthAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorOauthAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ActorOauthAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ActorOauthAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ActorOauthAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ActorOauthAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2KeyValueStoresQueryKey(
  options?: Parameters<(typeof client.v2)['key-value-stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/key-value-stores', keyArgs] as const
}

export function getV2KeyValueStoresQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['key-value-stores']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2KeyValueStoresQueryKey>
  >({
    queryKey: getV2KeyValueStoresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['key-value-stores'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2KeyValueStores<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['key-value-stores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2KeyValueStoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2KeyValueStores<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['key-value-stores']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2KeyValueStoresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2KeyValueStoresMutationKey() {
  return ['v2', '/v2/key-value-stores', 'POST'] as const
}

export function getPostV2KeyValueStoresMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['key-value-stores']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v2)['key-value-stores']['post']>[0]
      options?: Parameters<(typeof client.v2)['key-value-stores']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2KeyValueStoresMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['key-value-stores'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2KeyValueStores<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['key-value-stores']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v2)['key-value-stores']['post']>[0]
          options?: Parameters<(typeof client.v2)['key-value-stores']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2KeyValueStoresMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2KeyValueStoresStoreIdQueryKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
) {
  return ['v2', '/v2/key-value-stores/{storeId}', params] as const
}

export function getV2KeyValueStoresStoreIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2KeyValueStoresStoreIdQueryKey>
  >({
    queryKey: getV2KeyValueStoresStoreIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['key-value-stores'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2KeyValueStoresStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2KeyValueStoresStoreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2KeyValueStoresStoreId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresStoreIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2KeyValueStoresStoreIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2KeyValueStoresStoreIdMutationKey() {
  return ['v2', '/v2/key-value-stores/{storeId}', 'PUT'] as const
}

export function getPutV2KeyValueStoresStoreIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['key-value-stores']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2KeyValueStoresStoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['key-value-stores'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2KeyValueStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2KeyValueStoresStoreIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2KeyValueStoresStoreIdMutationKey() {
  return ['v2', '/v2/key-value-stores/{storeId}', 'DELETE'] as const
}

export function getDeleteV2KeyValueStoresStoreIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['key-value-stores']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2KeyValueStoresStoreIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['key-value-stores'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2KeyValueStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2KeyValueStoresStoreIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2KeyValueStoresStoreIdKeysQueryKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/key-value-stores/{storeId}/keys', params, keyArgs] as const
}

export function getV2KeyValueStoresStoreIdKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2KeyValueStoresStoreIdKeysQueryKey>
  >({
    queryKey: getV2KeyValueStoresStoreIdKeysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['key-value-stores'](params).keys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2KeyValueStoresStoreIdKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresStoreIdKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2KeyValueStoresStoreIdKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2KeyValueStoresStoreIdKeys<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresStoreIdKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2KeyValueStoresStoreIdKeysQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2KeyValueStoresStoreIdRecordsQueryKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/key-value-stores/{storeId}/records', params, keyArgs] as const
}

export function getV2KeyValueStoresStoreIdRecordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2KeyValueStoresStoreIdRecordsQueryKey>
  >({
    queryKey: getV2KeyValueStoresStoreIdRecordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['key-value-stores'](params).records.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2KeyValueStoresStoreIdRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresStoreIdRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2KeyValueStoresStoreIdRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2KeyValueStoresStoreIdRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresStoreIdRecordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2KeyValueStoresStoreIdRecordsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/key-value-stores/{storeId}/records/{recordKey}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2KeyValueStoresStoreIdRecordsRecordKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey>
  >({
    queryKey: getV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['key-value-stores'](params)
        .records(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2KeyValueStoresStoreIdRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2KeyValueStoresStoreIdRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2KeyValueStoresStoreIdRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2KeyValueStoresStoreIdRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2KeyValueStoresStoreIdRecordsRecordKeyMutationKey() {
  return ['v2', '/v2/key-value-stores/{storeId}/records/{recordKey}', 'PUT'] as const
}

export function getPutV2KeyValueStoresStoreIdRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2KeyValueStoresStoreIdRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['key-value-stores'](params)
        .records(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2KeyValueStoresStoreIdRecordsRecordKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2KeyValueStoresStoreIdRecordsRecordKeyMutationKey() {
  return ['v2', '/v2/key-value-stores/{storeId}/records/{recordKey}', 'POST'] as const
}

export function getPostV2KeyValueStoresStoreIdRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2KeyValueStoresStoreIdRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['key-value-stores'](params)
        .records(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2KeyValueStoresStoreIdRecordsRecordKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2KeyValueStoresStoreIdRecordsRecordKeyMutationKey() {
  return ['v2', '/v2/key-value-stores/{storeId}/records/{recordKey}', 'DELETE'] as const
}

export function getDeleteV2KeyValueStoresStoreIdRecordsRecordKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2KeyValueStoresStoreIdRecordsRecordKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['key-value-stores'](params)
        .records(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2KeyValueStoresStoreIdRecordsRecordKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
) {
  return ['v2', '/v2/key-value-stores/{storeId}/records/{recordKey}', params, params2] as const
}

export function getHeadV2KeyValueStoresStoreIdRecordsRecordKeyQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey>
  >({
    queryKey: getHeadV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['key-value-stores'](params)
        .records(params2)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadV2KeyValueStoresStoreIdRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadV2KeyValueStoresStoreIdRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadV2KeyValueStoresStoreIdRecordsRecordKey<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV2KeyValueStoresStoreIdRecordsRecordKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadV2KeyValueStoresStoreIdRecordsRecordKeyQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DatasetsQueryKey(options?: Parameters<typeof client.v2.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/datasets', keyArgs] as const
}

export function getV2DatasetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.datasets.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.datasets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2DatasetsQueryKey>
  >({
    queryKey: getV2DatasetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.datasets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Datasets<
  TData = Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Datasets<
  TData = Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.datasets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DatasetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.datasets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DatasetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2DatasetsMutationKey() {
  return ['v2', '/v2/datasets', 'POST'] as const
}

export function getPostV2DatasetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.datasets.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.datasets.post>[0]
      options?: Parameters<typeof client.v2.datasets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DatasetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.datasets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.datasets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.datasets.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v2.datasets.post>[0]
          options?: Parameters<typeof client.v2.datasets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DatasetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DatasetsDatasetIdQueryKey(params: Parameters<typeof client.v2.datasets>[0]) {
  return ['v2', '/v2/datasets/{datasetId}', params] as const
}

export function getV2DatasetsDatasetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.datasets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DatasetsDatasetIdQueryKey>
  >({
    queryKey: getV2DatasetsDatasetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .datasets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DatasetsDatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DatasetsDatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.datasets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DatasetsDatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2DatasetsDatasetIdMutationKey() {
  return ['v2', '/v2/datasets/{datasetId}', 'PUT'] as const
}

export function getPutV2DatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2DatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.datasets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2DatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2DatasetsDatasetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2DatasetsDatasetIdMutationKey() {
  return ['v2', '/v2/datasets/{datasetId}', 'DELETE'] as const
}

export function getDeleteV2DatasetsDatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DatasetsDatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.datasets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2DatasetsDatasetIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DatasetsDatasetIdItemsQueryKey(
  params: Parameters<typeof client.v2.datasets>[0],
) {
  return ['v2', '/v2/datasets/{datasetId}/items', params] as const
}

export function getV2DatasetsDatasetIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DatasetsDatasetIdItemsQueryKey>
  >({
    queryKey: getV2DatasetsDatasetIdItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .datasets(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DatasetsDatasetIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DatasetsDatasetIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DatasetsDatasetIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DatasetsDatasetIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DatasetsDatasetIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DatasetsDatasetIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2DatasetsDatasetIdItemsMutationKey() {
  return ['v2', '/v2/datasets/{datasetId}/items', 'POST'] as const
}

export function getPostV2DatasetsDatasetIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DatasetsDatasetIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.datasets(params).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DatasetsDatasetIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DatasetsDatasetIdItemsMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadV2DatasetsDatasetIdItemsQueryKey(
  params: Parameters<typeof client.v2.datasets>[0],
) {
  return ['v2', '/v2/datasets/{datasetId}/items', params] as const
}

export function getHeadV2DatasetsDatasetIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadV2DatasetsDatasetIdItemsQueryKey>
  >({
    queryKey: getHeadV2DatasetsDatasetIdItemsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .datasets(params)
        .items.head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadV2DatasetsDatasetIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV2DatasetsDatasetIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadV2DatasetsDatasetIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadV2DatasetsDatasetIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV2DatasetsDatasetIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadV2DatasetsDatasetIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2DatasetsDatasetIdStatisticsQueryKey(
  params: Parameters<typeof client.v2.datasets>[0],
) {
  return ['v2', '/v2/datasets/{datasetId}/statistics', params] as const
}

export function getV2DatasetsDatasetIdStatisticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: Parameters<ReturnType<typeof client.v2.datasets>['statistics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DatasetsDatasetIdStatisticsQueryKey>
  >({
    queryKey: getV2DatasetsDatasetIdStatisticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .datasets(params)
        .statistics.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DatasetsDatasetIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DatasetsDatasetIdStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.datasets>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DatasetsDatasetIdStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DatasetsDatasetIdStatistics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DatasetsDatasetIdStatisticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.datasets>['statistics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DatasetsDatasetIdStatisticsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2RequestQueuesQueryKey(
  options?: Parameters<(typeof client.v2)['request-queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/request-queues', keyArgs] as const
}

export function getV2RequestQueuesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['request-queues']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2RequestQueuesQueryKey>
  >({
    queryKey: getV2RequestQueuesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['request-queues'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2RequestQueues<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['request-queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2RequestQueuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2RequestQueues<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['request-queues']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2RequestQueuesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2RequestQueuesMutationKey() {
  return ['v2', '/v2/request-queues', 'POST'] as const
}

export function getPostV2RequestQueuesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['request-queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['request-queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v2)['request-queues']['post']>[0]
      options?: Parameters<(typeof client.v2)['request-queues']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2RequestQueuesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2RequestQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['request-queues']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['request-queues']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v2)['request-queues']['post']>[0]
          options?: Parameters<(typeof client.v2)['request-queues']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2RequestQueuesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2RequestQueuesQueueIdQueryKey(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
) {
  return ['v2', '/v2/request-queues/{queueId}', params] as const
}

export function getV2RequestQueuesQueueIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2RequestQueuesQueueIdQueryKey>
  >({
    queryKey: getV2RequestQueuesQueueIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['request-queues'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2RequestQueuesQueueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2RequestQueuesQueueIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2RequestQueuesQueueId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueueIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2RequestQueuesQueueIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2RequestQueuesQueueIdMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}', 'PUT'] as const
}

export function getPutV2RequestQueuesQueueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['request-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2RequestQueuesQueueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2RequestQueuesQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2RequestQueuesQueueIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2RequestQueuesQueueIdMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}', 'DELETE'] as const
}

export function getDeleteV2RequestQueuesQueueIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['request-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2RequestQueuesQueueIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2RequestQueuesQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2RequestQueuesQueueIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2RequestQueuesQueueIdRequestsBatchMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/batch', 'POST'] as const
}

export function getPostV2RequestQueuesQueueIdRequestsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['request-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2RequestQueuesQueueIdRequestsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params).requests.batch.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2RequestQueuesQueueIdRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2RequestQueuesQueueIdRequestsBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2RequestQueuesQueueIdRequestsBatchMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/batch', 'DELETE'] as const
}

export function getDeleteV2RequestQueuesQueueIdRequestsBatchMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['request-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
      >[0]
      options: Parameters<
        ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2RequestQueuesQueueIdRequestsBatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params).requests.batch.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2RequestQueuesQueueIdRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2RequestQueuesQueueIdRequestsBatchMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2RequestQueuesQueueIdRequestsUnlockMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/unlock', 'POST'] as const
}

export function getPostV2RequestQueuesQueueIdRequestsUnlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['request-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2RequestQueuesQueueIdRequestsUnlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params).requests.unlock.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2RequestQueuesQueueIdRequestsUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2RequestQueuesQueueIdRequestsUnlockMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2RequestQueuesQueueIdRequestsQueryKey(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/request-queues/{queueId}/requests', params, keyArgs] as const
}

export function getV2RequestQueuesQueueIdRequestsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2RequestQueuesQueueIdRequestsQueryKey>
  >({
    queryKey: getV2RequestQueuesQueueIdRequestsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['request-queues'](params).requests.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2RequestQueuesQueueIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueueIdRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2RequestQueuesQueueIdRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2RequestQueuesQueueIdRequests<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueueIdRequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2RequestQueuesQueueIdRequestsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2RequestQueuesQueueIdRequestsMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests', 'POST'] as const
}

export function getPostV2RequestQueuesQueueIdRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['request-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2RequestQueuesQueueIdRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params).requests.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2RequestQueuesQueueIdRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['request-queues']>['requests']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2RequestQueuesQueueIdRequestsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2RequestQueuesQueueIdRequestsRequestIdQueryKey(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
) {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}', params, params2] as const
}

export function getV2RequestQueuesQueueIdRequestsRequestIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2RequestQueuesQueueIdRequestsRequestIdQueryKey>
  >({
    queryKey: getV2RequestQueuesQueueIdRequestsRequestIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['request-queues'](params)
        .requests(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2RequestQueuesQueueIdRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueueIdRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2RequestQueuesQueueIdRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2RequestQueuesQueueIdRequestsRequestId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueueIdRequestsRequestIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2RequestQueuesQueueIdRequestsRequestIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2RequestQueuesQueueIdRequestsRequestIdMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}', 'PUT'] as const
}

export function getPutV2RequestQueuesQueueIdRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2RequestQueuesQueueIdRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params)
        .requests(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2RequestQueuesQueueIdRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2RequestQueuesQueueIdRequestsRequestIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2RequestQueuesQueueIdRequestsRequestIdMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}', 'DELETE'] as const
}

export function getDeleteV2RequestQueuesQueueIdRequestsRequestIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2RequestQueuesQueueIdRequestsRequestIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params)
        .requests(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2RequestQueuesQueueIdRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2RequestQueuesQueueIdRequestsRequestIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2RequestQueuesQueueIdHeadQueryKey(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/request-queues/{queueId}/head', params, keyArgs] as const
}

export function getV2RequestQueuesQueueIdHeadQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2RequestQueuesQueueIdHeadQueryKey>
  >({
    queryKey: getV2RequestQueuesQueueIdHeadQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['request-queues'](params).head.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2RequestQueuesQueueIdHead<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueueIdHeadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2RequestQueuesQueueIdHeadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2RequestQueuesQueueIdHead<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RequestQueuesQueueIdHeadQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2RequestQueuesQueueIdHeadQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2RequestQueuesQueueIdHeadLockMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}/head/lock', 'POST'] as const
}

export function getPostV2RequestQueuesQueueIdHeadLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['request-queues']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']>[0]
      options: Parameters<
        ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2RequestQueuesQueueIdHeadLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params).head.lock.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2RequestQueuesQueueIdHeadLock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']
          >[0]
          options: Parameters<
            ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2RequestQueuesQueueIdHeadLockMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV2RequestQueuesQueueIdRequestsRequestIdLockMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}/lock', 'PUT'] as const
}

export function getPutV2RequestQueuesQueueIdRequestsRequestIdLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2RequestQueuesQueueIdRequestsRequestIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params)
        .requests(params2)
        .lock.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2RequestQueuesQueueIdRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['request-queues']>['requests']
              >['lock']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2RequestQueuesQueueIdRequestsRequestIdLockMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2RequestQueuesQueueIdRequestsRequestIdLockMutationKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}/lock', 'DELETE'] as const
}

export function getDeleteV2RequestQueuesQueueIdRequestsRequestIdLockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2RequestQueuesQueueIdRequestsRequestIdLockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['request-queues'](params)
        .requests(params2)
        .lock.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2RequestQueuesQueueIdRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client.v2)['request-queues']>['requests']
              >['lock']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['request-queues']>['requests']
            >['lock']['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.v2)['request-queues']>['requests']
            >['lock']['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2RequestQueuesQueueIdRequestsRequestIdLockMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WebhooksQueryKey() {
  return ['v2', '/v2/webhooks'] as const
}

export function getV2WebhooksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksQueryKey>
  >({
    queryKey: getV2WebhooksQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2WebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2WebhooksMutationKey() {
  return ['v2', '/v2/webhooks', 'POST'] as const
}

export function getPostV2WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.webhooks.post>[0]
      options?: Parameters<typeof client.v2.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.webhooks.post>[0]
          options?: Parameters<typeof client.v2.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdQueryKey(params: Parameters<typeof client.v2.webhooks>[0]) {
  return ['v2', '/v2/webhooks/{webhookId}', params] as const
}

export function getV2WebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
  >({
    queryKey: getV2WebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2WebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2WebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'PUT'] as const
}

export function getPutV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2WebhooksWebhookIdMutationKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'DELETE'] as const
}

export function getDeleteV2WebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2WebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2WebhooksWebhookIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2WebhooksWebhookIdTestMutationKey() {
  return ['v2', '/v2/webhooks/{webhookId}/test', 'POST'] as const
}

export function getPostV2WebhooksWebhookIdTestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2WebhooksWebhookIdTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.webhooks(params).test.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2WebhooksWebhookIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['test']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['test']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2WebhooksWebhookIdTestMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2WebhooksWebhookIdDispatchesQueryKey(
  params: Parameters<typeof client.v2.webhooks>[0],
) {
  return ['v2', '/v2/webhooks/{webhookId}/dispatches', params] as const
}

export function getV2WebhooksWebhookIdDispatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhooksWebhookIdDispatchesQueryKey>
  >({
    queryKey: getV2WebhooksWebhookIdDispatchesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .webhooks(params)
        .dispatches.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2WebhooksWebhookIdDispatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdDispatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2WebhooksWebhookIdDispatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2WebhooksWebhookIdDispatches<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhooksWebhookIdDispatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2WebhooksWebhookIdDispatchesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2WebhookDispatchesQueryKey() {
  return ['v2', '/v2/webhook-dispatches'] as const
}

export function getV2WebhookDispatchesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['webhook-dispatches']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhookDispatchesQueryKey>
  >({
    queryKey: getV2WebhookDispatchesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['webhook-dispatches'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2WebhookDispatches<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhookDispatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['webhook-dispatches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2WebhookDispatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2WebhookDispatches<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhookDispatchesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['webhook-dispatches']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2WebhookDispatchesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2WebhookDispatchesDispatchIdQueryKey(
  params: Parameters<(typeof client.v2)['webhook-dispatches']>[0],
) {
  return ['v2', '/v2/webhook-dispatches/{dispatchId}', params] as const
}

export function getV2WebhookDispatchesDispatchIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['webhook-dispatches']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2WebhookDispatchesDispatchIdQueryKey>
  >({
    queryKey: getV2WebhookDispatchesDispatchIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['webhook-dispatches'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2WebhookDispatchesDispatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['webhook-dispatches']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhookDispatchesDispatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2WebhookDispatchesDispatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2WebhookDispatchesDispatchId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['webhook-dispatches']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2WebhookDispatchesDispatchIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2WebhookDispatchesDispatchIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2SchedulesQueryKey() {
  return ['v2', '/v2/schedules'] as const
}

export function getV2SchedulesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.schedules.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SchedulesQueryKey>
  >({
    queryKey: getV2SchedulesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.schedules.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Schedules<
  TData = Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Schedules<
  TData = Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.schedules.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SchedulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2SchedulesMutationKey() {
  return ['v2', '/v2/schedules', 'POST'] as const
}

export function getPostV2SchedulesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.schedules.post>[0]
      options?: Parameters<typeof client.v2.schedules.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SchedulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.schedules.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.schedules.post>[0]
          options?: Parameters<typeof client.v2.schedules.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SchedulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SchedulesScheduleIdQueryKey(
  params: Parameters<typeof client.v2.schedules>[0],
) {
  return ['v2', '/v2/schedules/{scheduleId}', params] as const
}

export function getV2SchedulesScheduleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SchedulesScheduleIdQueryKey>
  >({
    queryKey: getV2SchedulesScheduleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .schedules(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SchedulesScheduleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SchedulesScheduleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesScheduleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SchedulesScheduleIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2SchedulesScheduleIdMutationKey() {
  return ['v2', '/v2/schedules/{scheduleId}', 'PUT'] as const
}

export function getPutV2SchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.schedules>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.schedules>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2SchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.schedules>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.schedules>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2SchedulesScheduleIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2SchedulesScheduleIdMutationKey() {
  return ['v2', '/v2/schedules/{scheduleId}', 'DELETE'] as const
}

export function getDeleteV2SchedulesScheduleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SchedulesScheduleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2SchedulesScheduleIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2SchedulesScheduleIdInvokeMutationKey() {
  return ['v2', '/v2/schedules/{scheduleId}/invoke', 'POST'] as const
}

export function getPostV2SchedulesScheduleIdInvokeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['invoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.schedules>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['invoke']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SchedulesScheduleIdInvokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.schedules(params).invoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SchedulesScheduleIdInvoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['invoke']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['invoke']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SchedulesScheduleIdInvokeMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SchedulesScheduleIdLogQueryKey(
  params: Parameters<typeof client.v2.schedules>[0],
) {
  return ['v2', '/v2/schedules/{scheduleId}/log', params] as const
}

export function getV2SchedulesScheduleIdLogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: Parameters<ReturnType<typeof client.v2.schedules>['log']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SchedulesScheduleIdLogQueryKey>
  >({
    queryKey: getV2SchedulesScheduleIdLogQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .schedules(params)
        .log.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SchedulesScheduleIdLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesScheduleIdLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.schedules>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SchedulesScheduleIdLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SchedulesScheduleIdLog<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SchedulesScheduleIdLogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.schedules>['log']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SchedulesScheduleIdLogQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2StoreQueryKey(options?: Parameters<typeof client.v2.store.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/store', keyArgs] as const
}

export function getV2StoreQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.store.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.store.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2StoreQueryKey>
  >({
    queryKey: getV2StoreQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.store.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Store<
  TData = Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.store.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2StoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.store.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2StoreQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Store<
  TData = Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.store.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2StoreQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.store.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2StoreQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LogsBuildOrRunIdQueryKey(
  params: Parameters<typeof client.v2.logs>[0],
  options?: Parameters<ReturnType<typeof client.v2.logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/logs/{buildOrRunId}', params, keyArgs] as const
}

export function getV2LogsBuildOrRunIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.logs>[0],
  options?: Parameters<ReturnType<typeof client.v2.logs>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LogsBuildOrRunIdQueryKey>
  >({
    queryKey: getV2LogsBuildOrRunIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .logs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LogsBuildOrRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.logs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LogsBuildOrRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LogsBuildOrRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LogsBuildOrRunId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.logs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LogsBuildOrRunIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.logs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LogsBuildOrRunIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UsersUserIdQueryKey(params: Parameters<typeof client.v2.users>[0]) {
  return ['v2', '/v2/users/{userId}', params] as const
}

export function getV2UsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersUserIdQueryKey>
  >({
    queryKey: getV2UsersUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UsersMeQueryKey() {
  return ['v2', '/v2/users/me'] as const
}

export function getV2UsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersMeQueryKey>
  >({
    queryKey: getV2UsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UsersMeUsageMonthlyQueryKey(
  options?: Parameters<typeof client.v2.users.me.usage.monthly.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/users/me/usage/monthly', keyArgs] as const
}

export function getV2UsersMeUsageMonthlyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.users.me.usage.monthly.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersMeUsageMonthlyQueryKey>
  >({
    queryKey: getV2UsersMeUsageMonthlyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.users.me.usage.monthly.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UsersMeUsageMonthly<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersMeUsageMonthlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.me.usage.monthly.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UsersMeUsageMonthlyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UsersMeUsageMonthly<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersMeUsageMonthlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.me.usage.monthly.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UsersMeUsageMonthlyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UsersMeLimitsQueryKey() {
  return ['v2', '/v2/users/me/limits'] as const
}

export function getV2UsersMeLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.users.me.limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.users.me.limits.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersMeLimitsQueryKey>
  >({
    queryKey: getV2UsersMeLimitsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.users.me.limits.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2UsersMeLimits<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.users.me.limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersMeLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.me.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UsersMeLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UsersMeLimits<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.users.me.limits.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersMeLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.users.me.limits.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UsersMeLimitsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2UsersMeLimitsMutationKey() {
  return ['v2', '/v2/users/me/limits', 'PUT'] as const
}

export function getPutV2UsersMeLimitsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.limits.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.users.me.limits.put>[0]
      options?: Parameters<typeof client.v2.users.me.limits.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UsersMeLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users.me.limits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UsersMeLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.limits.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.users.me.limits.put>[0]
          options?: Parameters<typeof client.v2.users.me.limits.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UsersMeLimitsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2UsersUserIdUsageMonthlyQueryKey(
  params: Parameters<typeof client.v2.users>[0],
  options?: Parameters<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/users/{userId}/usage/monthly', params, keyArgs] as const
}

export function getV2UsersUserIdUsageMonthlyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: Parameters<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersUserIdUsageMonthlyQueryKey>
  >({
    queryKey: getV2UsersUserIdUsageMonthlyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .users(params)
        .usage.monthly.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UsersUserIdUsageMonthly<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdUsageMonthlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UsersUserIdUsageMonthlyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UsersUserIdUsageMonthly<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdUsageMonthlyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UsersUserIdUsageMonthlyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2UsersUserIdLimitsQueryKey(params: Parameters<typeof client.v2.users>[0]) {
  return ['v2', '/v2/users/{userId}/limits', params] as const
}

export function getV2UsersUserIdLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: Parameters<ReturnType<typeof client.v2.users>['limits']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2UsersUserIdLimitsQueryKey>
  >({
    queryKey: getV2UsersUserIdLimitsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .users(params)
        .limits.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2UsersUserIdLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2UsersUserIdLimitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2UsersUserIdLimits<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UsersUserIdLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.users>['limits']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2UsersUserIdLimitsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2UsersUserIdLimitsMutationKey() {
  return ['v2', '/v2/users/{userId}/limits', 'PUT'] as const
}

export function getPutV2UsersUserIdLimitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2UsersUserIdLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.users(params).limits.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2UsersUserIdLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2UsersUserIdLimitsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2IntegrationsGitQueryKey() {
  return ['v2', '/v2/integrations/git'] as const
}

export function getV2IntegrationsGitQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.integrations.git.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.integrations.git.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.integrations.git.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.integrations.git.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2IntegrationsGitQueryKey>
  >({
    queryKey: getV2IntegrationsGitQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.integrations.git.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2IntegrationsGit<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.integrations.git.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.integrations.git.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.integrations.git.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2IntegrationsGitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.integrations.git.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2IntegrationsGitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2IntegrationsGit<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.integrations.git.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.integrations.git.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.integrations.git.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2IntegrationsGitQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.integrations.git.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2IntegrationsGitQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2IntegrationsGitProviderIdCreateRepoMutationKey() {
  return ['v2', '/v2/integrations/git/{providerId}/create-repo', 'POST'] as const
}

export function getPostV2IntegrationsGitProviderIdCreateRepoMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.integrations.git>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2IntegrationsGitProviderIdCreateRepoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.integrations
        .git(params)
        ['create-repo'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2IntegrationsGitProviderIdCreateRepo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.integrations.git>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.integrations.git>['create-repo']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2IntegrationsGitProviderIdCreateRepoMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2IntegrationsGitProviderIdRegisterDeploymentKeyMutationKey() {
  return ['v2', '/v2/integrations/git/{providerId}/register-deployment-key', 'POST'] as const
}

export function getPostV2IntegrationsGitProviderIdRegisterDeploymentKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.integrations.git>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2IntegrationsGitProviderIdRegisterDeploymentKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.integrations
        .git(params)
        ['register-deployment-key'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2IntegrationsGitProviderIdRegisterDeploymentKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.integrations.git>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2IntegrationsGitProviderIdRegisterDeploymentKeyMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2BrowserInfoQueryKey() {
  return ['v2', '/v2/browser-info'] as const
}

export function getV2BrowserInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['browser-info']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BrowserInfoQueryKey>
  >({
    queryKey: getV2BrowserInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['browser-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2BrowserInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BrowserInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['browser-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2BrowserInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2BrowserInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BrowserInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['browser-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2BrowserInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2BrowserInfoMutationKey() {
  return ['v2', '/v2/browser-info', 'PUT'] as const
}

export function getPutV2BrowserInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['browser-info']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v2)['browser-info']['put']>[0]
      options?: Parameters<(typeof client.v2)['browser-info']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2BrowserInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['browser-info'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2BrowserInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['browser-info']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v2)['browser-info']['put']>[0]
          options?: Parameters<(typeof client.v2)['browser-info']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2BrowserInfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2BrowserInfoMutationKey() {
  return ['v2', '/v2/browser-info', 'POST'] as const
}

export function getPostV2BrowserInfoMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['browser-info']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v2)['browser-info']['post']>[0]
      options?: Parameters<(typeof client.v2)['browser-info']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BrowserInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['browser-info'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BrowserInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['browser-info']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v2)['browser-info']['post']>[0]
          options?: Parameters<(typeof client.v2)['browser-info']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BrowserInfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2BrowserInfoMutationKey() {
  return ['v2', '/v2/browser-info', 'DELETE'] as const
}

export function getDeleteV2BrowserInfoMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['browser-info']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['browser-info']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v2)['browser-info']['delete']>[0]
      options?: Parameters<(typeof client.v2)['browser-info']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2BrowserInfoMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['browser-info'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2BrowserInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['browser-info']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['browser-info']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v2)['browser-info']['delete']>[0]
          options?: Parameters<(typeof client.v2)['browser-info']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2BrowserInfoMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ToolsEncodeAndSignMutationKey() {
  return ['v2', '/v2/tools/encode-and-sign', 'POST'] as const
}

export function getPostV2ToolsEncodeAndSignMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.tools)['encode-and-sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.tools)['encode-and-sign']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[0]
      options?: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ToolsEncodeAndSignMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.tools['encode-and-sign'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ToolsEncodeAndSign<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.tools)['encode-and-sign']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.tools)['encode-and-sign']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[0]
          options?: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ToolsEncodeAndSignMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ToolsDecodeAndVerifyMutationKey() {
  return ['v2', '/v2/tools/decode-and-verify', 'POST'] as const
}

export function getPostV2ToolsDecodeAndVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.tools)['decode-and-verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.tools)['decode-and-verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[0]
      options?: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ToolsDecodeAndVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.tools['decode-and-verify'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ToolsDecodeAndVerify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.tools)['decode-and-verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.tools)['decode-and-verify']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[0]
          options?: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ToolsDecodeAndVerifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
