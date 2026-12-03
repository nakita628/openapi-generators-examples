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

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1RepositoryExternalConnectionDomainRepositoryExternalConnectionMutationKey() {
  return [
    'v1',
    '/v1/repository/external-connection#domain&repository&external-connection',
    'POST',
  ] as const
}

export function getPostV1RepositoryExternalConnectionDomainRepositoryExternalConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1RepositoryExternalConnectionDomainRepositoryExternalConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.repository[
        'external-connection#domain&repository&external-connection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RepositoryExternalConnectionDomainRepositoryExternalConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
          >[0]
          options: Parameters<
            (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['post']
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
    getPostV1RepositoryExternalConnectionDomainRepositoryExternalConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionMutationKey() {
  return [
    'v1',
    '/v1/repository/external-connection#domain&repository&external-connection',
    'DELETE',
  ] as const
}

export function getDeleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
      >[0]
      options: Parameters<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.repository[
        'external-connection#domain&repository&external-connection'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RepositoryExternalConnectionDomainRepositoryExternalConnection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
          >[0]
          options: Parameters<
            (typeof client.v1.repository)['external-connection#domain&repository&external-connection']['delete']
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
    getDeleteV1RepositoryExternalConnectionDomainRepositoryExternalConnectionMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageMutationKey() {
  return [
    'v1',
    '/v1/package/versions/copy#domain&source-repository&destination-repository&format&package',
    'POST',
  ] as const
}

export function getPostV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.package.versions[
        'copy#domain&source-repository&destination-repository&format&package'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
          >[0]
          options: Parameters<
            (typeof client.v1.package.versions)['copy#domain&source-repository&destination-repository&format&package']['post']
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
    getPostV1PackageVersionsCopyDomainSourceRepositoryDestinationRepositoryFormatPackageMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DomainDomainQueryKey(
  options: Parameters<(typeof client.v1)['domain#domain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domain#domain', keyArgs] as const
}

export function getV1DomainDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>['error'], null>,
>(options: Parameters<(typeof client.v1)['domain#domain']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainDomainQueryKey>
  >({
    queryKey: getV1DomainDomainQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['domain#domain'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DomainDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['domain#domain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1DomainDomainQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DomainDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['domain#domain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['domain#domain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1DomainDomainQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1DomainDomainMutationKey() {
  return ['v1', '/v1/domain#domain', 'POST'] as const
}

export function getPostV1DomainDomainMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['domain#domain']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['domain#domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['domain#domain']['post']>[0]
      options: Parameters<(typeof client.v1)['domain#domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['domain#domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainDomain<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['domain#domain']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['domain#domain']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['domain#domain']['post']>[0]
          options: Parameters<(typeof client.v1)['domain#domain']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DomainDomainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1DomainDomainMutationKey() {
  return ['v1', '/v1/domain#domain', 'DELETE'] as const
}

export function getDeleteV1DomainDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['domain#domain']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['domain#domain']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1)['domain#domain']['delete']>[0]
      options: Parameters<(typeof client.v1)['domain#domain']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DomainDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['domain#domain'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DomainDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['domain#domain']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['domain#domain']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v1)['domain#domain']['delete']>[0]
          options: Parameters<(typeof client.v1)['domain#domain']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DomainDomainMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1RepositoryDomainRepositoryQueryKey(
  options: Parameters<(typeof client.v1)['repository#domain&repository']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/repository#domain&repository', keyArgs] as const
}

export function getV1RepositoryDomainRepositoryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1)['repository#domain&repository']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RepositoryDomainRepositoryQueryKey>
  >({
    queryKey: getV1RepositoryDomainRepositoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['repository#domain&repository'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1RepositoryDomainRepository<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RepositoryDomainRepositoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['repository#domain&repository']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1RepositoryDomainRepositoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RepositoryDomainRepository<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RepositoryDomainRepositoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['repository#domain&repository']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1RepositoryDomainRepositoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1RepositoryDomainRepositoryMutationKey() {
  return ['v1', '/v1/repository#domain&repository', 'PUT'] as const
}

export function getPutV1RepositoryDomainRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[0]
      options: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RepositoryDomainRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['repository#domain&repository'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1RepositoryDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[0]
          options: Parameters<(typeof client.v1)['repository#domain&repository']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1RepositoryDomainRepositoryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RepositoryDomainRepositoryMutationKey() {
  return ['v1', '/v1/repository#domain&repository', 'POST'] as const
}

export function getPostV1RepositoryDomainRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[0]
      options: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RepositoryDomainRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['repository#domain&repository'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1RepositoryDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[0]
          options: Parameters<(typeof client.v1)['repository#domain&repository']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RepositoryDomainRepositoryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1RepositoryDomainRepositoryMutationKey() {
  return ['v1', '/v1/repository#domain&repository', 'DELETE'] as const
}

export function getDeleteV1RepositoryDomainRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[0]
      options: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RepositoryDomainRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['repository#domain&repository'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RepositoryDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['repository#domain&repository']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[0]
          options: Parameters<(typeof client.v1)['repository#domain&repository']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1RepositoryDomainRepositoryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1DomainPermissionsPolicyDomainQueryKey(
  options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/domain/permissions/policy#domain', keyArgs] as const
}

export function getV1DomainPermissionsPolicyDomainQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1DomainPermissionsPolicyDomainQueryKey>
  >({
    queryKey: getV1DomainPermissionsPolicyDomainQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.domain.permissions['policy#domain'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1DomainPermissionsPolicyDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainPermissionsPolicyDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1DomainPermissionsPolicyDomainQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1DomainPermissionsPolicyDomain<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DomainPermissionsPolicyDomainQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1DomainPermissionsPolicyDomainQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV1DomainPermissionsPolicyDomainMutationKey() {
  return ['v1', '/v1/domain/permissions/policy#domain', 'DELETE'] as const
}

export function getDeleteV1DomainPermissionsPolicyDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[0]
      options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DomainPermissionsPolicyDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domain.permissions['policy#domain'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DomainPermissionsPolicyDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.domain.permissions)['policy#domain']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[0]
          options: Parameters<(typeof client.v1.domain.permissions)['policy#domain']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DomainPermissionsPolicyDomainMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PackageDomainRepositoryFormatPackageQueryKey(
  options: Parameters<(typeof client.v1)['package#domain&repository&format&package']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/package#domain&repository&format&package', keyArgs] as const
}

export function getV1PackageDomainRepositoryFormatPackageQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.v1)['package#domain&repository&format&package']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PackageDomainRepositoryFormatPackageQueryKey>
  >({
    queryKey: getV1PackageDomainRepositoryFormatPackageQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['package#domain&repository&format&package'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PackageDomainRepositoryFormatPackage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackageDomainRepositoryFormatPackageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['package#domain&repository&format&package']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PackageDomainRepositoryFormatPackageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PackageDomainRepositoryFormatPackage<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1)['package#domain&repository&format&package']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackageDomainRepositoryFormatPackageQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['package#domain&repository&format&package']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PackageDomainRepositoryFormatPackageQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PackageDomainRepositoryFormatPackageMutationKey() {
  return ['v1', '/v1/package#domain&repository&format&package', 'POST'] as const
}

export function getPostV1PackageDomainRepositoryFormatPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['package#domain&repository&format&package']['post']>[0]
      options: Parameters<(typeof client.v1)['package#domain&repository&format&package']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PackageDomainRepositoryFormatPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['package#domain&repository&format&package'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackageDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1)['package#domain&repository&format&package']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1)['package#domain&repository&format&package']['post']
          >[0]
          options: Parameters<
            (typeof client.v1)['package#domain&repository&format&package']['post']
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
  const mutationDefaults = getPostV1PackageDomainRepositoryFormatPackageMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1PackageDomainRepositoryFormatPackageMutationKey() {
  return ['v1', '/v1/package#domain&repository&format&package', 'DELETE'] as const
}

export function getDeleteV1PackageDomainRepositoryFormatPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['package#domain&repository&format&package']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1)['package#domain&repository&format&package']['delete']>[0]
      options: Parameters<
        (typeof client.v1)['package#domain&repository&format&package']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PackageDomainRepositoryFormatPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['package#domain&repository&format&package'].delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PackageDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1)['package#domain&repository&format&package']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1)['package#domain&repository&format&package']['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.v1)['package#domain&repository&format&package']['delete']
          >[0]
          options: Parameters<
            (typeof client.v1)['package#domain&repository&format&package']['delete']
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
  const mutationDefaults = getDeleteV1PackageDomainRepositoryFormatPackageMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PackageVersionsDeleteDomainRepositoryFormatPackageMutationKey() {
  return ['v1', '/v1/package/versions/delete#domain&repository&format&package', 'POST'] as const
}

export function getPostV1PackageVersionsDeleteDomainRepositoryFormatPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PackageVersionsDeleteDomainRepositoryFormatPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.package.versions[
        'delete#domain&repository&format&package'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackageVersionsDeleteDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
          >[0]
          options: Parameters<
            (typeof client.v1.package.versions)['delete#domain&repository&format&package']['post']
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
    getPostV1PackageVersionsDeleteDomainRepositoryFormatPackageMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1RepositoryPermissionsPoliciesDomainRepositoryMutationKey() {
  return ['v1', '/v1/repository/permissions/policies#domain&repository', 'DELETE'] as const
}

export function getDeleteV1RepositoryPermissionsPoliciesDomainRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policies#domain&repository']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
      >[0]
      options: Parameters<
        (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1RepositoryPermissionsPoliciesDomainRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.repository.permissions[
        'policies#domain&repository'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1RepositoryPermissionsPoliciesDomainRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policies#domain&repository']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
          >[0]
          options: Parameters<
            (typeof client.v1.repository.permissions)['policies#domain&repository']['delete']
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
  const mutationDefaults = getDeleteV1RepositoryPermissionsPoliciesDomainRepositoryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PackageVersionDomainRepositoryFormatPackageVersionQueryKey(
  options: Parameters<
    (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/package/version#domain&repository&format&package&version', keyArgs] as const
}

export function getV1PackageVersionDomainRepositoryFormatPackageVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PackageVersionDomainRepositoryFormatPackageVersionQueryKey>
  >({
    queryKey: getV1PackageVersionDomainRepositoryFormatPackageVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.package[
        'version#domain&repository&format&package&version'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PackageVersionDomainRepositoryFormatPackageVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackageVersionDomainRepositoryFormatPackageVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PackageVersionDomainRepositoryFormatPackageVersionQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PackageVersionDomainRepositoryFormatPackageVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackageVersionDomainRepositoryFormatPackageVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.package)['version#domain&repository&format&package&version']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PackageVersionDomainRepositoryFormatPackageVersionQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PackageVersionsDisposeDomainRepositoryFormatPackageMutationKey() {
  return ['v1', '/v1/package/versions/dispose#domain&repository&format&package', 'POST'] as const
}

export function getPostV1PackageVersionsDisposeDomainRepositoryFormatPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PackageVersionsDisposeDomainRepositoryFormatPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.package.versions[
        'dispose#domain&repository&format&package'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackageVersionsDisposeDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
          >[0]
          options: Parameters<
            (typeof client.v1.package.versions)['dispose#domain&repository&format&package']['post']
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
    getPostV1PackageVersionsDisposeDomainRepositoryFormatPackageMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1AuthorizationTokenDomainMutationKey() {
  return ['v1', '/v1/authorization-token#domain', 'POST'] as const
}

export function getPostV1AuthorizationTokenDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['authorization-token#domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['authorization-token#domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[0]
      options: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1AuthorizationTokenDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['authorization-token#domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1AuthorizationTokenDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['authorization-token#domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['authorization-token#domain']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[0]
          options: Parameters<(typeof client.v1)['authorization-token#domain']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1AuthorizationTokenDomainMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetQueryKey(
  options: Parameters<
    (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/package/version/asset#domain&repository&format&package&version&asset',
    keyArgs,
  ] as const
}

export function getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetQueryKey>
  >({
    queryKey: getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.package.version[
        'asset#domain&repository&format&package&version&asset'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PackageVersionAssetDomainRepositoryFormatPackageVersionAsset<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PackageVersionAssetDomainRepositoryFormatPackageVersionAsset<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.package.version)['asset#domain&repository&format&package&version&asset']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PackageVersionAssetDomainRepositoryFormatPackageVersionAssetQueryOptions<
        TData,
        TError
      >(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionQueryKey(
  options: Parameters<
    (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/package/version/readme#domain&repository&format&package&version',
    keyArgs,
  ] as const
}

export function getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionQueryKey>
  >({
    queryKey: getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.package.version[
        'readme#domain&repository&format&package&version'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PackageVersionReadmeDomainRepositoryFormatPackageVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PackageVersionReadmeDomainRepositoryFormatPackageVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
      >
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.package.version)['readme#domain&repository&format&package&version']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1PackageVersionReadmeDomainRepositoryFormatPackageVersionQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1RepositoryEndpointDomainRepositoryFormatQueryKey(
  options: Parameters<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/repository/endpoint#domain&repository&format', keyArgs] as const
}

export function getV1RepositoryEndpointDomainRepositoryFormatQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RepositoryEndpointDomainRepositoryFormatQueryKey>
  >({
    queryKey: getV1RepositoryEndpointDomainRepositoryFormatQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.repository['endpoint#domain&repository&format'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1RepositoryEndpointDomainRepositoryFormat<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RepositoryEndpointDomainRepositoryFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.repository)['endpoint#domain&repository&format']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1RepositoryEndpointDomainRepositoryFormatQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RepositoryEndpointDomainRepositoryFormat<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.repository)['endpoint#domain&repository&format']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RepositoryEndpointDomainRepositoryFormatQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.repository)['endpoint#domain&repository&format']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1RepositoryEndpointDomainRepositoryFormatQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1RepositoryPermissionsPolicyDomainRepositoryQueryKey(
  options: Parameters<
    (typeof client.v1.repository.permissions)['policy#domain&repository']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/repository/permissions/policy#domain&repository', keyArgs] as const
}

export function getV1RepositoryPermissionsPolicyDomainRepositoryQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.v1.repository.permissions)['policy#domain&repository']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1RepositoryPermissionsPolicyDomainRepositoryQueryKey>
  >({
    queryKey: getV1RepositoryPermissionsPolicyDomainRepositoryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.repository.permissions[
        'policy#domain&repository'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1RepositoryPermissionsPolicyDomainRepository<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RepositoryPermissionsPolicyDomainRepositoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.repository.permissions)['policy#domain&repository']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV1RepositoryPermissionsPolicyDomainRepositoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1RepositoryPermissionsPolicyDomainRepository<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1RepositoryPermissionsPolicyDomainRepositoryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v1.repository.permissions)['policy#domain&repository']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV1RepositoryPermissionsPolicyDomainRepositoryQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1RepositoryPermissionsPolicyDomainRepositoryMutationKey() {
  return ['v1', '/v1/repository/permissions/policy#domain&repository', 'PUT'] as const
}

export function getPutV1RepositoryPermissionsPolicyDomainRepositoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
      >[0]
      options: Parameters<
        (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1RepositoryPermissionsPolicyDomainRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.repository.permissions[
        'policy#domain&repository'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1RepositoryPermissionsPolicyDomainRepository<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.v1.repository.permissions)['policy#domain&repository']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
          >[0]
          options: Parameters<
            (typeof client.v1.repository.permissions)['policy#domain&repository']['put']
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
  const mutationDefaults = getPutV1RepositoryPermissionsPolicyDomainRepositoryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DomainsMutationKey() {
  return ['v1', '/v1/domains', 'POST'] as const
}

export function getPostV1DomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.domains.post>[0]
      options?: Parameters<typeof client.v1.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Domains<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.domains.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.domains.post>[0]
          options?: Parameters<typeof client.v1.domains.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PackageVersionAssetsDomainRepositoryFormatPackageVersionMutationKey() {
  return [
    'v1',
    '/v1/package/version/assets#domain&repository&format&package&version',
    'POST',
  ] as const
}

export function getPostV1PackageVersionAssetsDomainRepositoryFormatPackageVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PackageVersionAssetsDomainRepositoryFormatPackageVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.package.version[
        'assets#domain&repository&format&package&version'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackageVersionAssetsDomainRepositoryFormatPackageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
          >[0]
          options: Parameters<
            (typeof client.v1.package.version)['assets#domain&repository&format&package&version']['post']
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
    getPostV1PackageVersionAssetsDomainRepositoryFormatPackageVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionMutationKey() {
  return [
    'v1',
    '/v1/package/version/dependencies#domain&repository&format&package&version',
    'POST',
  ] as const
}

export function getPostV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.package.version[
        'dependencies#domain&repository&format&package&version'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackageVersionDependenciesDomainRepositoryFormatPackageVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
          >[0]
          options: Parameters<
            (typeof client.v1.package.version)['dependencies#domain&repository&format&package&version']['post']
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
    getPostV1PackageVersionDependenciesDomainRepositoryFormatPackageVersionMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PackageVersionsDomainRepositoryFormatPackageMutationKey() {
  return ['v1', '/v1/package/versions#domain&repository&format&package', 'POST'] as const
}

export function getPostV1PackageVersionsDomainRepositoryFormatPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.package)['versions#domain&repository&format&package']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v1.package)['versions#domain&repository&format&package']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.v1.package)['versions#domain&repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package)['versions#domain&repository&format&package']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PackageVersionsDomainRepositoryFormatPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.package[
        'versions#domain&repository&format&package'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackageVersionsDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.package)['versions#domain&repository&format&package']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package)['versions#domain&repository&format&package']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.v1.package)['versions#domain&repository&format&package']['post']
          >[0]
          options: Parameters<
            (typeof client.v1.package)['versions#domain&repository&format&package']['post']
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
  const mutationDefaults = getPostV1PackageVersionsDomainRepositoryFormatPackageMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PackagesDomainRepositoryMutationKey() {
  return ['v1', '/v1/packages#domain&repository', 'POST'] as const
}

export function getPostV1PackagesDomainRepositoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['packages#domain&repository']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['packages#domain&repository']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[0]
      options: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PackagesDomainRepositoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['packages#domain&repository'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackagesDomainRepository<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['packages#domain&repository']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['packages#domain&repository']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[0]
          options: Parameters<(typeof client.v1)['packages#domain&repository']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PackagesDomainRepositoryMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1RepositoriesMutationKey() {
  return ['v1', '/v1/repositories', 'POST'] as const
}

export function getPostV1RepositoriesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.repositories.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v1.repositories.post>[0]
      options?: Parameters<typeof client.v1.repositories.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1RepositoriesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.repositories.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Repositories<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.repositories.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.repositories.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v1.repositories.post>[0]
          options?: Parameters<typeof client.v1.repositories.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1RepositoriesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DomainRepositoriesDomainMutationKey() {
  return ['v1', '/v1/domain/repositories#domain', 'POST'] as const
}

export function getPostV1DomainRepositoriesDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain)['repositories#domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1.domain)['repositories#domain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[0]
      options: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DomainRepositoriesDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domain['repositories#domain'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DomainRepositoriesDomain<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.domain)['repositories#domain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1.domain)['repositories#domain']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[0]
          options: Parameters<(typeof client.v1.domain)['repositories#domain']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DomainRepositoriesDomainMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TagsResourceArnMutationKey() {
  return ['v1', '/v1/tags#resourceArn', 'POST'] as const
}

export function getPostV1TagsResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['tags#resourceArn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['tags#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[0]
      options: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['tags#resourceArn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['tags#resourceArn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['tags#resourceArn']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[0]
          options: Parameters<(typeof client.v1)['tags#resourceArn']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TagsResourceArnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256MutationKey() {
  return [
    'v1',
    '/v1/package/version/publish#domain&repository&format&package&version&asset&x-amz-content-sha256',
    'POST',
  ] as const
}

export function getPostV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.package.version[
        'publish#domain&repository&format&package&version&asset&x-amz-content-sha256'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
          >[0]
          options: Parameters<
            (typeof client.v1.package.version)['publish#domain&repository&format&package&version&asset&x-amz-content-sha256']['post']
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
    getPostV1PackageVersionPublishDomainRepositoryFormatPackageVersionAssetXAmzContentSha256MutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV1DomainPermissionsPolicyMutationKey() {
  return ['v1', '/v1/domain/permissions/policy', 'PUT'] as const
}

export function getPutV1DomainPermissionsPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domain.permissions.policy.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v1.domain.permissions.policy.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v1.domain.permissions.policy.put>[0]
      options?: Parameters<typeof client.v1.domain.permissions.policy.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DomainPermissionsPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domain.permissions.policy.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DomainPermissionsPolicy<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domain.permissions.policy.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.domain.permissions.policy.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.domain.permissions.policy.put>[0]
          options?: Parameters<typeof client.v1.domain.permissions.policy.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DomainPermissionsPolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1TagResourceArnMutationKey() {
  return ['v1', '/v1/tag#resourceArn', 'POST'] as const
}

export function getPostV1TagResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['tag#resourceArn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['tag#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[0]
      options: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TagResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['tag#resourceArn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TagResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['tag#resourceArn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['tag#resourceArn']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[0]
          options: Parameters<(typeof client.v1)['tag#resourceArn']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1TagResourceArnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1UntagResourceArnMutationKey() {
  return ['v1', '/v1/untag#resourceArn', 'POST'] as const
}

export function getPostV1UntagResourceArnMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['untag#resourceArn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['untag#resourceArn']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[0]
      options: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1UntagResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['untag#resourceArn'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1UntagResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['untag#resourceArn']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['untag#resourceArn']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[0]
          options: Parameters<(typeof client.v1)['untag#resourceArn']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1UntagResourceArnMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageMutationKey() {
  return [
    'v1',
    '/v1/package/versions/update_status#domain&repository&format&package',
    'POST',
  ] as const
}

export function getPostV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
      >[0]
      options: Parameters<
        (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.package.versions[
        'update_status#domain&repository&format&package'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PackageVersionsUpdateStatusDomainRepositoryFormatPackage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
          >[0]
          options: Parameters<
            (typeof client.v1.package.versions)['update_status#domain&repository&format&package']['post']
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
    getPostV1PackageVersionsUpdateStatusDomainRepositoryFormatPackageMutationOptions<
      TError,
      TOnMutateResult
    >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
