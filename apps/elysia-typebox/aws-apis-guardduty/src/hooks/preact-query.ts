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

export function getAdminKey() {
  return ['admin'] as const
}

export function getDetectorKey() {
  return ['detector'] as const
}

export function getInvitationKey() {
  return ['invitation'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getDetectorDetectorIdAdministratorQueryKey(
  params: Parameters<typeof client.detector>[0],
) {
  return ['detector', '/detector/{detectorId}/administrator', params] as const
}

export function getDetectorDetectorIdAdministratorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['administrator']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdAdministratorQueryKey>
  >({
    queryKey: getDetectorDetectorIdAdministratorQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .administrator.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdAdministrator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdAdministratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['administrator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdAdministratorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdAdministrator<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdAdministratorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['administrator']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdAdministratorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdAdministratorMutationKey() {
  return ['detector', '/detector/{detectorId}/administrator', 'POST'] as const
}

export function getPostDetectorDetectorIdAdministratorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdAdministratorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).administrator.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdAdministrator<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['administrator']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['administrator']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdAdministratorMutationOptions<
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

export function getDetectorDetectorIdMasterQueryKey(params: Parameters<typeof client.detector>[0]) {
  return ['detector', '/detector/{detectorId}/master', params] as const
}

export function getDetectorDetectorIdMasterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['master']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdMasterQueryKey>
  >({
    queryKey: getDetectorDetectorIdMasterQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .master.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdMaster<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdMasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['master']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdMasterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdMaster<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['master']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdMasterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['master']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdMasterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdMasterMutationKey() {
  return ['detector', '/detector/{detectorId}/master', 'POST'] as const
}

export function getPostDetectorDetectorIdMasterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['master']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['master']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['master']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMasterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).master.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMaster<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['master']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['master']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['master']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['master']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdMasterMutationOptions<TError, TOnMutateResult>(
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

export function getPostDetectorDetectorIdFindingsArchiveMutationKey() {
  return ['detector', '/detector/{detectorId}/findings/archive', 'POST'] as const
}

export function getPostDetectorDetectorIdFindingsArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['findings']['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['findings']['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFindingsArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).findings.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFindingsArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['findings']['archive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['findings']['archive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdFindingsArchiveMutationOptions<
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

export function getDetectorQueryKey(options?: Parameters<typeof client.detector.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector', keyArgs] as const
}

export function getDetectorQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.detector.get>>['error'], null>,
>(options?: Parameters<typeof client.detector.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorQueryKey>
  >({
    queryKey: getDetectorQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.detector.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDetector<
  TData = Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.detector.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.detector.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDetectorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDetector<
  TData = Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.detector.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.detector.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.detector.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDetectorQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDetectorMutationKey() {
  return ['detector', '/detector', 'POST'] as const
}

export function getPostDetectorMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.detector.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.detector.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.detector.post>[0]
      options?: Parameters<typeof client.detector.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetector<
  TError = Exclude<Awaited<ReturnType<typeof client.detector.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.detector.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.detector.post>[0]
          options?: Parameters<typeof client.detector.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDetectorDetectorIdFilterQueryKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['filter']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/filter', params, keyArgs] as const
}

export function getDetectorDetectorIdFilterQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['filter']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdFilterQueryKey>
  >({
    queryKey: getDetectorDetectorIdFilterQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .filter.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['filter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdFilterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdFilter<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdFilterQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['filter']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdFilterQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdFilterMutationKey() {
  return ['detector', '/detector/{detectorId}/filter', 'POST'] as const
}

export function getPostDetectorDetectorIdFilterMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['filter']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['filter']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).filter.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFilter<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['filter']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['filter']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['filter']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdFilterMutationOptions<TError, TOnMutateResult>(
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

export function getDetectorDetectorIdIpsetQueryKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['ipset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/ipset', params, keyArgs] as const
}

export function getDetectorDetectorIdIpsetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['ipset']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdIpsetQueryKey>
  >({
    queryKey: getDetectorDetectorIdIpsetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .ipset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdIpset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdIpsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['ipset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdIpsetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdIpset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdIpsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['ipset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdIpsetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdIpsetMutationKey() {
  return ['detector', '/detector/{detectorId}/ipset', 'POST'] as const
}

export function getPostDetectorDetectorIdIpsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdIpsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).ipset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdIpset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['ipset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['ipset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdIpsetMutationOptions<TError, TOnMutateResult>(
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

export function getDetectorDetectorIdMemberQueryKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['member']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/member', params, keyArgs] as const
}

export function getDetectorDetectorIdMemberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['member']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdMemberQueryKey>
  >({
    queryKey: getDetectorDetectorIdMemberQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .member.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdMemberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdMember<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdMemberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['member']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdMemberQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdMemberMutationKey() {
  return ['detector', '/detector/{detectorId}/member', 'POST'] as const
}

export function getPostDetectorDetectorIdMemberMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['member']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['member']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['member']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMemberMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).member.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMember<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['member']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['member']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['member']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdMemberMutationOptions<TError, TOnMutateResult>(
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

export function getDetectorDetectorIdPublishingDestinationQueryKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/publishingDestination', params, keyArgs] as const
}

export function getDetectorDetectorIdPublishingDestinationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdPublishingDestinationQueryKey>
  >({
    queryKey: getDetectorDetectorIdPublishingDestinationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .publishingDestination.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdPublishingDestination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdPublishingDestinationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdPublishingDestinationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdPublishingDestination<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdPublishingDestinationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdPublishingDestinationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdPublishingDestinationMutationKey() {
  return ['detector', '/detector/{detectorId}/publishingDestination', 'POST'] as const
}

export function getPostDetectorDetectorIdPublishingDestinationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['publishingDestination']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['publishingDestination']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdPublishingDestinationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .detector(params)
        .publishingDestination.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdPublishingDestination<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['publishingDestination']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['publishingDestination']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['publishingDestination']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdPublishingDestinationMutationOptions<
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

export function getPostDetectorDetectorIdFindingsCreateMutationKey() {
  return ['detector', '/detector/{detectorId}/findings/create', 'POST'] as const
}

export function getPostDetectorDetectorIdFindingsCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['findings']['create']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['findings']['create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFindingsCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).findings.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFindingsCreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['findings']['create']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['findings']['create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdFindingsCreateMutationOptions<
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

export function getDetectorDetectorIdThreatintelsetQueryKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/threatintelset', params, keyArgs] as const
}

export function getDetectorDetectorIdThreatintelsetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdThreatintelsetQueryKey>
  >({
    queryKey: getDetectorDetectorIdThreatintelsetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .threatintelset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdThreatintelset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdThreatintelsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdThreatintelsetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdThreatintelset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdThreatintelsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdThreatintelsetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdThreatintelsetMutationKey() {
  return ['detector', '/detector/{detectorId}/threatintelset', 'POST'] as const
}

export function getPostDetectorDetectorIdThreatintelsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdThreatintelsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).threatintelset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdThreatintelset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['threatintelset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['threatintelset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdThreatintelsetMutationOptions<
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

export function getPostInvitationDeclineMutationKey() {
  return ['invitation', '/invitation/decline', 'POST'] as const
}

export function getPostInvitationDeclineMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.decline.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitation.decline.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitation.decline.post>[0]
      options?: Parameters<typeof client.invitation.decline.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationDeclineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitation.decline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationDecline<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.decline.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.invitation.decline.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.invitation.decline.post>[0]
          options?: Parameters<typeof client.invitation.decline.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationDeclineMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDetectorDetectorIdQueryKey(params: Parameters<typeof client.detector>[0]) {
  return ['detector', '/detector/{detectorId}', params] as const
}

export function getDetectorDetectorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdQueryKey>
  >({
    queryKey: getDetectorDetectorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDetectorDetectorIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDetectorDetectorIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDetectorDetectorIdMutationKey() {
  return ['detector', '/detector/{detectorId}', 'POST'] as const
}

export function getPostDetectorDetectorIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detector>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.detector>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDetectorDetectorIdMutationKey() {
  return ['detector', '/detector/{detectorId}', 'DELETE'] as const
}

export function getDeleteDetectorDetectorIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.detector>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDetectorDetectorIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDetectorDetectorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.detector>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDetectorDetectorIdMutationOptions<TError, TOnMutateResult>(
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

export function getDetectorDetectorIdFilterFilterNameQueryKey(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
) {
  return ['detector', '/detector/{detectorId}/filter/{filterName}', params, params2] as const
}

export function getDetectorDetectorIdFilterFilterNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdFilterFilterNameQueryKey>
  >({
    queryKey: getDetectorDetectorIdFilterFilterNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .filter(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdFilterFilterName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdFilterFilterNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdFilterFilterNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdFilterFilterName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdFilterFilterNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdFilterFilterNameQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdFilterFilterNameMutationKey() {
  return ['detector', '/detector/{detectorId}/filter/{filterName}', 'POST'] as const
}

export function getPostDetectorDetectorIdFilterFilterNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFilterFilterNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).filter(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFilterFilterName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdFilterFilterNameMutationOptions<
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

export function getDeleteDetectorDetectorIdFilterFilterNameMutationKey() {
  return ['detector', '/detector/{detectorId}/filter/{filterName}', 'DELETE'] as const
}

export function getDeleteDetectorDetectorIdFilterFilterNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDetectorDetectorIdFilterFilterNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).filter(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDetectorDetectorIdFilterFilterName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['filter']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.detector>['filter']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.detector>['filter']>['delete']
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
  const mutationDefaults = getDeleteDetectorDetectorIdFilterFilterNameMutationOptions<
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

export function getDetectorDetectorIdIpsetIpSetIdQueryKey(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
) {
  return ['detector', '/detector/{detectorId}/ipset/{ipSetId}', params, params2] as const
}

export function getDetectorDetectorIdIpsetIpSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdIpsetIpSetIdQueryKey>
  >({
    queryKey: getDetectorDetectorIdIpsetIpSetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .ipset(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdIpsetIpSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdIpsetIpSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdIpsetIpSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdIpsetIpSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdIpsetIpSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdIpsetIpSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdIpsetIpSetIdMutationKey() {
  return ['detector', '/detector/{detectorId}/ipset/{ipSetId}', 'POST'] as const
}

export function getPostDetectorDetectorIdIpsetIpSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdIpsetIpSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).ipset(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdIpsetIpSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdIpsetIpSetIdMutationOptions<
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

export function getDeleteDetectorDetectorIdIpsetIpSetIdMutationKey() {
  return ['detector', '/detector/{detectorId}/ipset/{ipSetId}', 'DELETE'] as const
}

export function getDeleteDetectorDetectorIdIpsetIpSetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDetectorDetectorIdIpsetIpSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).ipset(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDetectorDetectorIdIpsetIpSetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['ipset']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.detector>['ipset']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDetectorDetectorIdIpsetIpSetIdMutationOptions<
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

export function getPostInvitationDeleteMutationKey() {
  return ['invitation', '/invitation/delete', 'POST'] as const
}

export function getPostInvitationDeleteMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.invitation.delete.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.invitation.delete.post>[0]
      options?: Parameters<typeof client.invitation.delete.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInvitationDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.invitation.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInvitationDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.delete.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.invitation.delete.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.invitation.delete.post>[0]
          options?: Parameters<typeof client.invitation.delete.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInvitationDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdMemberDeleteMutationKey() {
  return ['detector', '/detector/{detectorId}/member/delete', 'POST'] as const
}

export function getPostDetectorDetectorIdMemberDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['member']['delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMemberDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).member.delete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMemberDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['member']['delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['member']['delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdMemberDeleteMutationOptions<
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

export function getDetectorDetectorIdPublishingDestinationDestinationIdQueryKey(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
) {
  return [
    'detector',
    '/detector/{detectorId}/publishingDestination/{destinationId}',
    params,
    params2,
  ] as const
}

export function getDetectorDetectorIdPublishingDestinationDestinationIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdPublishingDestinationDestinationIdQueryKey>
  >({
    queryKey: getDetectorDetectorIdPublishingDestinationDestinationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .publishingDestination(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdPublishingDestinationDestinationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdPublishingDestinationDestinationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdPublishingDestinationDestinationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdPublishingDestinationDestinationId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdPublishingDestinationDestinationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdPublishingDestinationDestinationIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdPublishingDestinationDestinationIdMutationKey() {
  return [
    'detector',
    '/detector/{detectorId}/publishingDestination/{destinationId}',
    'POST',
  ] as const
}

export function getPostDetectorDetectorIdPublishingDestinationDestinationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdPublishingDestinationDestinationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .detector(params)
        .publishingDestination(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdPublishingDestinationDestinationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['post']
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
    getPostDetectorDetectorIdPublishingDestinationDestinationIdMutationOptions<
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

export function getDeleteDetectorDetectorIdPublishingDestinationDestinationIdMutationKey() {
  return [
    'detector',
    '/detector/{detectorId}/publishingDestination/{destinationId}',
    'DELETE',
  ] as const
}

export function getDeleteDetectorDetectorIdPublishingDestinationDestinationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDetectorDetectorIdPublishingDestinationDestinationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .detector(params)
        .publishingDestination(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDetectorDetectorIdPublishingDestinationDestinationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['publishingDestination']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.detector>['publishingDestination']>['delete']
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
    getDeleteDetectorDetectorIdPublishingDestinationDestinationIdMutationOptions<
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

export function getDetectorDetectorIdThreatintelsetThreatIntelSetIdQueryKey(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
) {
  return [
    'detector',
    '/detector/{detectorId}/threatintelset/{threatIntelSetId}',
    params,
    params2,
  ] as const
}

export function getDetectorDetectorIdThreatintelsetThreatIntelSetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdThreatintelsetThreatIntelSetIdQueryKey>
  >({
    queryKey: getDetectorDetectorIdThreatintelsetThreatIntelSetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .threatintelset(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdThreatintelsetThreatIntelSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdThreatintelsetThreatIntelSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdThreatintelsetThreatIntelSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdThreatintelsetThreatIntelSetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdThreatintelsetThreatIntelSetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdThreatintelsetThreatIntelSetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdThreatintelsetThreatIntelSetIdMutationKey() {
  return ['detector', '/detector/{detectorId}/threatintelset/{threatIntelSetId}', 'POST'] as const
}

export function getPostDetectorDetectorIdThreatintelsetThreatIntelSetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdThreatintelsetThreatIntelSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .detector(params)
        .threatintelset(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdThreatintelsetThreatIntelSetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.detector>['threatintelset']>['post']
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
  const mutationDefaults = getPostDetectorDetectorIdThreatintelsetThreatIntelSetIdMutationOptions<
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

export function getDeleteDetectorDetectorIdThreatintelsetThreatIntelSetIdMutationKey() {
  return ['detector', '/detector/{detectorId}/threatintelset/{threatIntelSetId}', 'DELETE'] as const
}

export function getDeleteDetectorDetectorIdThreatintelsetThreatIntelSetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDetectorDetectorIdThreatintelsetThreatIntelSetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .detector(params)
        .threatintelset(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDetectorDetectorIdThreatintelsetThreatIntelSetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  params2: Parameters<ReturnType<typeof client.detector>['threatintelset']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.detector>['threatintelset']>['delete']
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
  const mutationDefaults = getDeleteDetectorDetectorIdThreatintelsetThreatIntelSetIdMutationOptions<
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

export function getPostDetectorDetectorIdMalwareScansMutationKey() {
  return ['detector', '/detector/{detectorId}/malware-scans', 'POST'] as const
}

export function getPostDetectorDetectorIdMalwareScansMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scans']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMalwareScansMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params)['malware-scans'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMalwareScans<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scans']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scans']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['malware-scans']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdMalwareScansMutationOptions<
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

export function getDetectorDetectorIdAdminQueryKey(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['admin']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['detector', '/detector/{detectorId}/admin', params, keyArgs] as const
}

export function getDetectorDetectorIdAdminQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['admin']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdAdminQueryKey>
  >({
    queryKey: getDetectorDetectorIdAdminQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        .admin.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdAdmin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['admin']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdAdminQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdAdmin<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['admin']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdAdminQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdAdminMutationKey() {
  return ['detector', '/detector/{detectorId}/admin', 'POST'] as const
}

export function getPostDetectorDetectorIdAdminMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['admin']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['admin']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdAdminMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).admin.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdAdmin<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['admin']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['admin']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['admin']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdAdminMutationOptions<TError, TOnMutateResult>(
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

export function getPostAdminDisableMutationKey() {
  return ['admin', '/admin/disable', 'POST'] as const
}

export function getPostAdminDisableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.disable.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.disable.post>[0]
      options?: Parameters<typeof client.admin.disable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.disable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.disable.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.disable.post>[0]
          options?: Parameters<typeof client.admin.disable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminDisableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdAdministratorDisassociateMutationKey() {
  return ['detector', '/detector/{detectorId}/administrator/disassociate', 'POST'] as const
}

export function getPostDetectorDetectorIdAdministratorDisassociateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['administrator']['disassociate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.detector>['administrator']['disassociate']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.detector>['administrator']['disassociate']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.detector>['administrator']['disassociate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdAdministratorDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .detector(params)
        .administrator.disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdAdministratorDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['administrator']['disassociate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.detector>['administrator']['disassociate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.detector>['administrator']['disassociate']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['administrator']['disassociate']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdAdministratorDisassociateMutationOptions<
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

export function getPostDetectorDetectorIdMasterDisassociateMutationKey() {
  return ['detector', '/detector/{detectorId}/master/disassociate', 'POST'] as const
}

export function getPostDetectorDetectorIdMasterDisassociateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['master']['disassociate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['master']['disassociate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.detector>['master']['disassociate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['master']['disassociate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMasterDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).master.disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMasterDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['master']['disassociate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['master']['disassociate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.detector>['master']['disassociate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['master']['disassociate']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdMasterDisassociateMutationOptions<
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

export function getPostDetectorDetectorIdMemberDisassociateMutationKey() {
  return ['detector', '/detector/{detectorId}/member/disassociate', 'POST'] as const
}

export function getPostDetectorDetectorIdMemberDisassociateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['member']['disassociate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['member']['disassociate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['member']['disassociate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['member']['disassociate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMemberDisassociateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).member.disassociate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMemberDisassociate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['member']['disassociate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['member']['disassociate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['member']['disassociate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['member']['disassociate']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdMemberDisassociateMutationOptions<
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

export function getPostAdminEnableMutationKey() {
  return ['admin', '/admin/enable', 'POST'] as const
}

export function getPostAdminEnableMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.admin.enable.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.admin.enable.post>[0]
      options?: Parameters<typeof client.admin.enable.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAdminEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.admin.enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAdminEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.admin.enable.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.admin.enable.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.admin.enable.post>[0]
          options?: Parameters<typeof client.admin.enable.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAdminEnableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdCoverageStatisticsMutationKey() {
  return ['detector', '/detector/{detectorId}/coverage/statistics', 'POST'] as const
}

export function getPostDetectorDetectorIdCoverageStatisticsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['coverage']['statistics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['statistics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['coverage']['statistics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['coverage']['statistics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdCoverageStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).coverage.statistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdCoverageStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['coverage']['statistics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['statistics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['coverage']['statistics']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['coverage']['statistics']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdCoverageStatisticsMutationOptions<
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

export function getPostDetectorDetectorIdFindingsGetMutationKey() {
  return ['detector', '/detector/{detectorId}/findings/get', 'POST'] as const
}

export function getPostDetectorDetectorIdFindingsGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['get']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFindingsGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).findings.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFindingsGet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['get']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['findings']['get']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdFindingsGetMutationOptions<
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

export function getPostDetectorDetectorIdFindingsStatisticsMutationKey() {
  return ['detector', '/detector/{detectorId}/findings/statistics', 'POST'] as const
}

export function getPostDetectorDetectorIdFindingsStatisticsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['findings']['statistics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['statistics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['findings']['statistics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['findings']['statistics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFindingsStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).findings.statistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFindingsStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['findings']['statistics']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['statistics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['findings']['statistics']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['findings']['statistics']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdFindingsStatisticsMutationOptions<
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

export function getInvitationCountQueryKey() {
  return ['invitation', '/invitation/count'] as const
}

export function getInvitationCountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.count.get>>['error'], null>,
>(options?: Parameters<typeof client.invitation.count.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitationCountQueryKey>
  >({
    queryKey: getInvitationCountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invitation.count.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvitationCount<
  TData = Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitation.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitationCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitationCount<
  TData = Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.count.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitation.count.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationCountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitation.count.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitationCountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDetectorDetectorIdMalwareScanSettingsQueryKey(
  params: Parameters<typeof client.detector>[0],
) {
  return ['detector', '/detector/{detectorId}/malware-scan-settings', params] as const
}

export function getDetectorDetectorIdMalwareScanSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDetectorDetectorIdMalwareScanSettingsQueryKey>
  >({
    queryKey: getDetectorDetectorIdMalwareScanSettingsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .detector(params)
        ['malware-scan-settings'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDetectorDetectorIdMalwareScanSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdMalwareScanSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDetectorDetectorIdMalwareScanSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDetectorDetectorIdMalwareScanSettings<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDetectorDetectorIdMalwareScanSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDetectorDetectorIdMalwareScanSettingsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDetectorDetectorIdMalwareScanSettingsMutationKey() {
  return ['detector', '/detector/{detectorId}/malware-scan-settings', 'POST'] as const
}

export function getPostDetectorDetectorIdMalwareScanSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMalwareScanSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .detector(params)
        ['malware-scan-settings'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMalwareScanSettings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['malware-scan-settings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['malware-scan-settings']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['malware-scan-settings']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdMalwareScanSettingsMutationOptions<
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

export function getPostDetectorDetectorIdMemberDetectorGetMutationKey() {
  return ['detector', '/detector/{detectorId}/member/detector/get', 'POST'] as const
}

export function getPostDetectorDetectorIdMemberDetectorGetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['member']['detector']['get']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['member']['detector']['get']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['member']['detector']['get']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.detector>['member']['detector']['get']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMemberDetectorGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).member.detector.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMemberDetectorGet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['member']['detector']['get']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.detector>['member']['detector']['get']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.detector>['member']['detector']['get']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['member']['detector']['get']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdMemberDetectorGetMutationOptions<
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

export function getPostDetectorDetectorIdMemberGetMutationKey() {
  return ['detector', '/detector/{detectorId}/member/get', 'POST'] as const
}

export function getPostDetectorDetectorIdMemberGetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMemberGetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).member.get.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMemberGet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['member']['get']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['member']['get']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdMemberGetMutationOptions<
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

export function getPostDetectorDetectorIdFreeTrialDaysRemainingMutationKey() {
  return ['detector', '/detector/{detectorId}/freeTrial/daysRemaining', 'POST'] as const
}

export function getPostDetectorDetectorIdFreeTrialDaysRemainingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFreeTrialDaysRemainingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .detector(params)
        .freeTrial.daysRemaining.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFreeTrialDaysRemaining<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['freeTrial']['daysRemaining']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdFreeTrialDaysRemainingMutationOptions<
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

export function getPostDetectorDetectorIdUsageStatisticsMutationKey() {
  return ['detector', '/detector/{detectorId}/usage/statistics', 'POST'] as const
}

export function getPostDetectorDetectorIdUsageStatisticsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['usage']['statistics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['usage']['statistics']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['usage']['statistics']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['usage']['statistics']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdUsageStatisticsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).usage.statistics.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdUsageStatistics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['usage']['statistics']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['usage']['statistics']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['usage']['statistics']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['usage']['statistics']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdUsageStatisticsMutationOptions<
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

export function getPostDetectorDetectorIdMemberInviteMutationKey() {
  return ['detector', '/detector/{detectorId}/member/invite', 'POST'] as const
}

export function getPostDetectorDetectorIdMemberInviteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['member']['invite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMemberInviteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).member.invite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMemberInvite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['invite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['member']['invite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['member']['invite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdMemberInviteMutationOptions<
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

export function getPostDetectorDetectorIdCoverageMutationKey() {
  return ['detector', '/detector/{detectorId}/coverage', 'POST'] as const
}

export function getPostDetectorDetectorIdCoverageMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdCoverageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).coverage.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdCoverage<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['coverage']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['coverage']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdCoverageMutationOptions<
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

export function getPostDetectorDetectorIdFindingsMutationKey() {
  return ['detector', '/detector/{detectorId}/findings', 'POST'] as const
}

export function getPostDetectorDetectorIdFindingsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['findings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['findings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFindingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).findings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFindings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['findings']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['findings']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdFindingsMutationOptions<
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

export function getInvitationQueryKey(options?: Parameters<typeof client.invitation.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['invitation', '/invitation', keyArgs] as const
}

export function getInvitationQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.get>>['error'], null>,
>(options?: Parameters<typeof client.invitation.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInvitationQueryKey>
  >({
    queryKey: getInvitationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.invitation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInvitation<
  TData = Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getInvitationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseInvitation<
  TData = Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.invitation.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.invitation.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getInvitationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.invitation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getInvitationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAdminQueryKey(options?: Parameters<typeof client.admin.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['admin', '/admin', keyArgs] as const
}

export function getAdminQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.get>>['error'], null>,
>(options?: Parameters<typeof client.admin.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAdminQueryKey>
  >({
    queryKey: getAdminQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.admin.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAdmin<
  TData = Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAdminQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAdmin<
  TData = Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.admin.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.admin.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAdminQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.admin.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAdminQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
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
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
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

export function getPostDetectorDetectorIdMemberStartMutationKey() {
  return ['detector', '/detector/{detectorId}/member/start', 'POST'] as const
}

export function getPostDetectorDetectorIdMemberStartMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['member']['start']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMemberStartMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).member.start.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMemberStart<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['start']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['member']['start']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['member']['start']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdMemberStartMutationOptions<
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

export function getPostDetectorDetectorIdMemberStopMutationKey() {
  return ['detector', '/detector/{detectorId}/member/stop', 'POST'] as const
}

export function getPostDetectorDetectorIdMemberStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['member']['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMemberStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).member.stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMemberStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.detector>['member']['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['member']['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[0]
          options?: Parameters<ReturnType<typeof client.detector>['member']['stop']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDetectorDetectorIdMemberStopMutationOptions<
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

export function getPostDetectorDetectorIdFindingsUnarchiveMutationKey() {
  return ['detector', '/detector/{detectorId}/findings/unarchive', 'POST'] as const
}

export function getPostDetectorDetectorIdFindingsUnarchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['findings']['unarchive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['unarchive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['findings']['unarchive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['findings']['unarchive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFindingsUnarchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).findings.unarchive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFindingsUnarchive<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['findings']['unarchive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['unarchive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['findings']['unarchive']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['findings']['unarchive']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdFindingsUnarchiveMutationOptions<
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

export function getPostDetectorDetectorIdFindingsFeedbackMutationKey() {
  return ['detector', '/detector/{detectorId}/findings/feedback', 'POST'] as const
}

export function getPostDetectorDetectorIdFindingsFeedbackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['findings']['feedback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['feedback']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.detector>['findings']['feedback']['post']>[0]
      options?: Parameters<ReturnType<typeof client.detector>['findings']['feedback']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdFindingsFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.detector(params).findings.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdFindingsFeedback<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['findings']['feedback']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.detector>['findings']['feedback']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.detector>['findings']['feedback']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['findings']['feedback']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdFindingsFeedbackMutationOptions<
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

export function getPostDetectorDetectorIdMemberDetectorUpdateMutationKey() {
  return ['detector', '/detector/{detectorId}/member/detector/update', 'POST'] as const
}

export function getPostDetectorDetectorIdMemberDetectorUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['member']['detector']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.detector>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.detector>['member']['detector']['update']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.detector>['member']['detector']['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.detector>['member']['detector']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDetectorDetectorIdMemberDetectorUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .detector(params)
        .member.detector.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDetectorDetectorIdMemberDetectorUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.detector>['member']['detector']['update']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.detector>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.detector>['member']['detector']['update']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.detector>['member']['detector']['update']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.detector>['member']['detector']['update']['post']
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
  const mutationDefaults = getPostDetectorDetectorIdMemberDetectorUpdateMutationOptions<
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
