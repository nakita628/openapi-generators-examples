import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getServiceInfoKey() {
  return ['service-info'] as const
}

export function getToolClassesKey() {
  return ['toolClasses'] as const
}

export function getToolsKey() {
  return ['tools'] as const
}

export function getServiceInfoQueryKey() {
  return ['service-info', '/service-info'] as const
}

export function getServiceInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['service-info']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['service-info']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServiceInfoQueryKey>
  >({
    queryKey: getServiceInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['service-info'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServiceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServiceInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServiceInfo<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['service-info']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['service-info']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['service-info']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServiceInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['service-info']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServiceInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getToolsIdQueryKey(
  params: Parameters<typeof client.tools>[0],
  options?: Parameters<ReturnType<typeof client.tools>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools/{id}', params, keyArgs] as const
}

export function getToolsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tools>[0],
  options?: Parameters<ReturnType<typeof client.tools>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolsIdQueryKey>
  >({
    queryKey: getToolsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseToolsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getToolsIdVersionsQueryKey(
  params: Parameters<typeof client.tools>[0],
  options?: Parameters<ReturnType<typeof client.tools>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools/{id}/versions', params, keyArgs] as const
}

export function getToolsIdVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  options?: Parameters<ReturnType<typeof client.tools>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsQueryKey>
  >({
    queryKey: getToolsIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolsIdVersionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseToolsIdVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tools>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tools>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolsIdVersionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdQueryKey(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
) {
  return ['tools', '/tools/{id}/versions/{version_id}', params, params2] as const
}

export function getToolsIdVersionsVersionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdQueryKey>
  >({
    queryKey: getToolsIdVersionsVersionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .versions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsIdVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolsIdVersionsVersionIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolsIdVersionsVersionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolsIdVersionsVersionIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolsQueryKey(options?: Parameters<typeof client.tools.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tools', '/tools', keyArgs] as const
}

export function getToolsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(options?: Parameters<typeof client.tools.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolsQueryKey>
  >({
    queryKey: getToolsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.tools.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTools<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTools<
  TData = Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.tools.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.tools.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getToolsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.tools.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdTypeDescriptorQueryKey(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
) {
  return [
    'tools',
    '/tools/{id}/versions/{version_id}/{type}/descriptor',
    params,
    params2,
    params3,
  ] as const
}

export function getToolsIdVersionsVersionIdTypeDescriptorQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorQueryKey>
  >({
    queryKey: getToolsIdVersionsVersionIdTypeDescriptorQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .versions(params2)(params3)
        .descriptor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsIdVersionsVersionIdTypeDescriptor<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.tools>['versions']>
              >['descriptor']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolsIdVersionsVersionIdTypeDescriptorQueryOptions<TData, TError>(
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

export function useSuspenseToolsIdVersionsVersionIdTypeDescriptor<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.tools>['versions']>
              >['descriptor']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolsIdVersionsVersionIdTypeDescriptorQueryOptions<TData, TError>(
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

export function getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
  >[0],
) {
  return [
    'tools',
    '/tools/{id}/versions/{version_id}/{type}/descriptor/{relative_path}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey>
  >({
    queryKey: getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey(
      params,
      params2,
      params3,
      params4,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .versions(params2)(params3)
        .descriptor(params4)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsIdVersionsVersionIdTypeDescriptorRelativePath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolsIdVersionsVersionIdTypeDescriptorRelativePath<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  params4: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['descriptor']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolsIdVersionsVersionIdTypeDescriptorRelativePathQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        params4,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolsIdVersionsVersionIdTypeTestsQueryKey(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
) {
  return [
    'tools',
    '/tools/{id}/versions/{version_id}/{type}/tests',
    params,
    params2,
    params3,
  ] as const
}

export function getToolsIdVersionsVersionIdTypeTestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdTypeTestsQueryKey>
  >({
    queryKey: getToolsIdVersionsVersionIdTypeTestsQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .versions(params2)(params3)
        .tests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsIdVersionsVersionIdTypeTests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdTypeTestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolsIdVersionsVersionIdTypeTestsQueryOptions<TData, TError>(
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

export function useSuspenseToolsIdVersionsVersionIdTypeTests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdTypeTestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['tests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolsIdVersionsVersionIdTypeTestsQueryOptions<TData, TError>(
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

export function getToolsIdVersionsVersionIdTypeFilesQueryKey(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'tools',
    '/tools/{id}/versions/{version_id}/{type}/files',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getToolsIdVersionsVersionIdTypeFilesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdTypeFilesQueryKey>
  >({
    queryKey: getToolsIdVersionsVersionIdTypeFilesQueryKey(params, params2, params3, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .versions(params2)(params3)
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsIdVersionsVersionIdTypeFiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdTypeFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolsIdVersionsVersionIdTypeFilesQueryOptions<TData, TError>(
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

export function useSuspenseToolsIdVersionsVersionIdTypeFiles<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.tools>['versions']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdTypeFilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>>['files']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolsIdVersionsVersionIdTypeFilesQueryOptions<TData, TError>(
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

export function getToolsIdVersionsVersionIdContainerfileQueryKey(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
) {
  return ['tools', '/tools/{id}/versions/{version_id}/containerfile', params, params2] as const
}

export function getToolsIdVersionsVersionIdContainerfileQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getToolsIdVersionsVersionIdContainerfileQueryKey>
  >({
    queryKey: getToolsIdVersionsVersionIdContainerfileQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tools(params)
        .versions(params2)
        .containerfile.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useToolsIdVersionsVersionIdContainerfile<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdContainerfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getToolsIdVersionsVersionIdContainerfileQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseToolsIdVersionsVersionIdContainerfile<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.tools>[0],
  params2: Parameters<ReturnType<typeof client.tools>['versions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getToolsIdVersionsVersionIdContainerfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.tools>['versions']>['containerfile']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getToolsIdVersionsVersionIdContainerfileQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getToolClassesQueryKey() {
  return ['toolClasses', '/toolClasses'] as const
}

export function getToolClassesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.toolClasses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.toolClasses.get>>['error'], null>,
>(options?: Parameters<typeof client.toolClasses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.toolClasses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getToolClassesQueryKey>
  >({
    queryKey: getToolClassesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.toolClasses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useToolClasses<
  TData = Extract<Awaited<ReturnType<typeof client.toolClasses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.toolClasses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.toolClasses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getToolClassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.toolClasses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getToolClassesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseToolClasses<
  TData = Extract<Awaited<ReturnType<typeof client.toolClasses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.toolClasses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.toolClasses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getToolClassesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.toolClasses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getToolClassesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
