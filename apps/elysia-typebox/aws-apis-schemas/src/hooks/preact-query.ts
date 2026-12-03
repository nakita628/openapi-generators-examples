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

export function getTagsKey() {
  return ['tags'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV1DiscoverersQueryKey(
  options?: Parameters<typeof client.v1.discoverers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/discoverers', keyArgs] as const
}

export function getV1DiscoverersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discoverers.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.discoverers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DiscoverersQueryKey>
  >({
    queryKey: getV1DiscoverersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.discoverers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Discoverers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discoverers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DiscoverersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.discoverers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DiscoverersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Discoverers<
  TData = Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discoverers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.discoverers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1DiscoverersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.discoverers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DiscoverersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1DiscoverersMutationKey() {
  return ['v1', '/v1/discoverers', 'POST'] as const
}

export function getPostV1DiscoverersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discoverers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.discoverers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.discoverers.post>[0]
      options?: Parameters<typeof client.v1.discoverers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DiscoverersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.discoverers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Discoverers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discoverers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.discoverers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.discoverers.post>[0]
          options?: Parameters<typeof client.v1.discoverers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DiscoverersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RegistriesNameRegistryNameQueryKey(
  params: Parameters<typeof client.v1.registries.name>[0],
) {
  return ['v1', '/v1/registries/name/{registryName}', params] as const
}

export function getV1RegistriesNameRegistryNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: Parameters<ReturnType<typeof client.v1.registries.name>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RegistriesNameRegistryNameQueryKey>
  >({
    queryKey: getV1RegistriesNameRegistryNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RegistriesNameRegistryName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.registries.name>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1RegistriesNameRegistryNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RegistriesNameRegistryName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.registries.name>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1RegistriesNameRegistryNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1RegistriesNameRegistryNameMutationKey() {
  return ['v1', '/v1/registries/name/{registryName}', 'PUT'] as const
}

export function getPutV1RegistriesNameRegistryNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.registries.name>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RegistriesNameRegistryNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registries.name(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1RegistriesNameRegistryName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.registries.name>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1RegistriesNameRegistryNameMutationOptions<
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

export function getPostV1RegistriesNameRegistryNameMutationKey() {
  return ['v1', '/v1/registries/name/{registryName}', 'POST'] as const
}

export function getPostV1RegistriesNameRegistryNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.registries.name>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistriesNameRegistryNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registries.name(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistriesNameRegistryName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.registries.name>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RegistriesNameRegistryNameMutationOptions<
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

export function getDeleteV1RegistriesNameRegistryNameMutationKey() {
  return ['v1', '/v1/registries/name/{registryName}', 'DELETE'] as const
}

export function getDeleteV1RegistriesNameRegistryNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.registries.name>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RegistriesNameRegistryNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registries.name(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RegistriesNameRegistryName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.registries.name>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1RegistriesNameRegistryNameMutationOptions<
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

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameQueryKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameQueryKey>
  >({
    queryKey: getV1RegistriesNameRegistryNameSchemasNameSchemaNameQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationKey() {
  return ['v1', '/v1/registries/name/{registryName}/schemas/name/{schemaName}', 'PUT'] as const
}

export function getPutV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['put']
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
  const mutationDefaults = getPutV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationOptions<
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

export function getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationKey() {
  return ['v1', '/v1/registries/name/{registryName}/schemas/name/{schemaName}', 'POST'] as const
}

export function getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['post']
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
  const mutationDefaults = getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationOptions<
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

export function getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationKey() {
  return ['v1', '/v1/registries/name/{registryName}/schemas/name/{schemaName}', 'DELETE'] as const
}

export function getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RegistriesNameRegistryNameSchemasNameSchemaName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['delete']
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
    getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameMutationOptions<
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

export function getV1DiscoverersIdDiscovererIdQueryKey(
  params: Parameters<typeof client.v1.discoverers.id>[0],
) {
  return ['v1', '/v1/discoverers/id/{discovererId}', params] as const
}

export function getV1DiscoverersIdDiscovererIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DiscoverersIdDiscovererIdQueryKey>
  >({
    queryKey: getV1DiscoverersIdDiscovererIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.discoverers
        .id(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DiscoverersIdDiscovererId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DiscoverersIdDiscovererIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1DiscoverersIdDiscovererIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DiscoverersIdDiscovererId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DiscoverersIdDiscovererIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1DiscoverersIdDiscovererIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1DiscoverersIdDiscovererIdMutationKey() {
  return ['v1', '/v1/discoverers/id/{discovererId}', 'PUT'] as const
}

export function getPutV1DiscoverersIdDiscovererIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.discoverers.id>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DiscoverersIdDiscovererIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.discoverers.id(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DiscoverersIdDiscovererId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DiscoverersIdDiscovererIdMutationOptions<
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

export function getDeleteV1DiscoverersIdDiscovererIdMutationKey() {
  return ['v1', '/v1/discoverers/id/{discovererId}', 'DELETE'] as const
}

export function getDeleteV1DiscoverersIdDiscovererIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.discoverers.id>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DiscoverersIdDiscovererIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.discoverers.id(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DiscoverersIdDiscovererId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DiscoverersIdDiscovererIdMutationOptions<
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

export function getV1PolicyQueryKey(options?: Parameters<typeof client.v1.policy.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/policy', keyArgs] as const
}

export function getV1PolicyQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.policy.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PolicyQueryKey>
  >({
    queryKey: getV1PolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.policy.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Policy<
  TData = Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Policy<
  TData = Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.policy.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.policy.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PolicyQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PolicyMutationKey() {
  return ['v1', '/v1/policy', 'PUT'] as const
}

export function getPutV1PolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.policy.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.policy.put>[0]
      options?: Parameters<typeof client.v1.policy.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1Policy<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.policy.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.policy.put>[0]
          options?: Parameters<typeof client.v1.policy.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1PolicyMutationKey() {
  return ['v1', '/v1/policy', 'DELETE'] as const
}

export function getDeleteV1PolicyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.policy.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.policy.delete>[0]
      options?: Parameters<typeof client.v1.policy.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.policy.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Policy<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policy.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.policy.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.policy.delete>[0]
          options?: Parameters<typeof client.v1.policy.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionMutationKey() {
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/version/{schemaVersion}',
    'DELETE',
  ] as const
}

export function getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        .version(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['version']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['version']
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
    getDeleteV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionSchemaVersionMutationOptions<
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

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageQueryKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageQueryKey>
  >({
    queryKey: getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        .language(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['language']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['language']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageMutationKey() {
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}',
    'POST',
  ] as const
}

export function getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        .language(params3)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguage<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['language']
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
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['language']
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
    getPostV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageMutationOptions<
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

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeQueryKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.registries.name>['schemas']['name']
    >['export#type']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/export#type',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['export#type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['export#type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options: Parameters<
    ReturnType<
      ReturnType<typeof client.v1.registries.name>['schemas']['name']
    >['export#type']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.registries.name>['schemas']['name']
          >['export#type']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeQueryKey>
  >({
    queryKey: getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        ['export#type'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['export#type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['export#type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['export#type']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.registries.name>['schemas']['name']
      >['export#type']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RegistriesNameRegistryNameSchemasNameSchemaNameExportType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['export#type']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['export#type']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['export#type']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<typeof client.v1.registries.name>['schemas']['name']
      >['export#type']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameExportTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceQueryKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
    >['source']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/language/{language}/source',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['source']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['source']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
    >['source']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
          >['source']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceQueryKey
    >
  >({
    queryKey: getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        .language(params3)
        .source.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['source']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['source']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['language']
              >['source']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
      >['source']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSource<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['source']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
        >['source']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v1.registries.name>['schemas']['name']
                >['language']
              >['source']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['language']
      >['source']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameLanguageLanguageSourceQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1DiscoverMutationKey() {
  return ['v1', '/v1/discover', 'POST'] as const
}

export function getPostV1DiscoverMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discover.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.discover.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.discover.post>[0]
      options?: Parameters<typeof client.v1.discover.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DiscoverMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.discover.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Discover<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.discover.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.discover.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.discover.post>[0]
          options?: Parameters<typeof client.v1.discover.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DiscoverMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RegistriesQueryKey(options?: Parameters<typeof client.v1.registries.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/registries', keyArgs] as const
}

export function getV1RegistriesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registries.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.registries.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1RegistriesQueryKey>
  >({
    queryKey: getV1RegistriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.registries.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Registries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.registries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1RegistriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Registries<
  TData = Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.registries.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.registries.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.registries.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1RegistriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsQueryKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/name/{schemaName}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v1.registries.name>['schemas']['name']
          >['versions']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsQueryKey>
  >({
    queryKey: getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.name(params2)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RegistriesNameRegistryNameSchemasNameSchemaNameVersions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['versions']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['name']
        >['versions']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  params2: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['name']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v1.registries.name>['schemas']['name']
              >['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['name']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasNameSchemaNameVersionsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1RegistriesNameRegistryNameSchemasQueryKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/registries/name/{registryName}/schemas', params, keyArgs] as const
}

export function getV1RegistriesNameRegistryNameSchemasQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RegistriesNameRegistryNameSchemasQueryKey>
  >({
    queryKey: getV1RegistriesNameRegistryNameSchemasQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RegistriesNameRegistryNameSchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RegistriesNameRegistryNameSchemas<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.registries.name>['schemas']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resource-arn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resource-arn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RegistriesNameRegistryNameSchemasSearchKeywordsQueryKey(
  params: Parameters<typeof client.v1.registries.name>[0],
  options: Parameters<
    ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/registries/name/{registryName}/schemas/search#keywords',
    params,
    keyArgs,
  ] as const
}

export function getV1RegistriesNameRegistryNameSchemasSearchKeywordsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options: Parameters<
    ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RegistriesNameRegistryNameSchemasSearchKeywordsQueryKey>
  >({
    queryKey: getV1RegistriesNameRegistryNameSchemasSearchKeywordsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.registries
        .name(params)
        .schemas['search#keywords'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RegistriesNameRegistryNameSchemasSearchKeywords<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasSearchKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasSearchKeywordsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RegistriesNameRegistryNameSchemasSearchKeywords<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.registries.name>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RegistriesNameRegistryNameSchemasSearchKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v1.registries.name>['schemas']['search#keywords']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1RegistriesNameRegistryNameSchemasSearchKeywordsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1DiscoverersIdDiscovererIdStartMutationKey() {
  return ['v1', '/v1/discoverers/id/{discovererId}/start', 'POST'] as const
}

export function getPostV1DiscoverersIdDiscovererIdStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.discoverers.id>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DiscoverersIdDiscovererIdStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.discoverers.id(params).start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DiscoverersIdDiscovererIdStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DiscoverersIdDiscovererIdStartMutationOptions<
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

export function getPostV1DiscoverersIdDiscovererIdStopMutationKey() {
  return ['v1', '/v1/discoverers/id/{discovererId}/stop', 'POST'] as const
}

export function getPostV1DiscoverersIdDiscovererIdStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.discoverers.id>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DiscoverersIdDiscovererIdStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.discoverers.id(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DiscoverersIdDiscovererIdStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.discoverers.id>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.discoverers.id>['stop']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DiscoverersIdDiscovererIdStopMutationOptions<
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
