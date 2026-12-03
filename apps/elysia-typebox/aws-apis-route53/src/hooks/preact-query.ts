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

export function get_20130401Key() {
  return ['2013-04-01'] as const
}

export function getPost20130401KeysigningkeyHostedZoneIdNameActivateMutationKey() {
  return ['2013-04-01', '/2013-04-01/keysigningkey/{HostedZoneId}/{Name}/activate', 'POST'] as const
}

export function getPost20130401KeysigningkeyHostedZoneIdNameActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401KeysigningkeyHostedZoneIdNameActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .keysigningkey(params)(params2)
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401KeysigningkeyHostedZoneIdNameActivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['activate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
            >['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
            >['activate']['post']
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
  const mutationDefaults = getPost20130401KeysigningkeyHostedZoneIdNameActivateMutationOptions<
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

export function getPost20130401HostedzoneIdAssociatevpcMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/associatevpc', 'POST'] as const
}

export function getPost20130401HostedzoneIdAssociatevpcMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdAssociatevpcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        .associatevpc.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdAssociatevpc<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['associatevpc']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdAssociatevpcMutationOptions<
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

export function get20130401CidrcollectionCidrCollectionIdQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/cidrcollection/{CidrCollectionId}', params, keyArgs] as const
}

export function get20130401CidrcollectionCidrCollectionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401CidrcollectionCidrCollectionIdQueryKey>
  >({
    queryKey: get20130401CidrcollectionCidrCollectionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .cidrcollection(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401CidrcollectionCidrCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401CidrcollectionCidrCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401CidrcollectionCidrCollectionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401CidrcollectionCidrCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401CidrcollectionCidrCollectionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401CidrcollectionCidrCollectionIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20130401CidrcollectionCidrCollectionIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/cidrcollection/{CidrCollectionId}', 'POST'] as const
}

export function getPost20130401CidrcollectionCidrCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401CidrcollectionCidrCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].cidrcollection(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401CidrcollectionCidrCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['post']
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
  const mutationDefaults = getPost20130401CidrcollectionCidrCollectionIdMutationOptions<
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

export function getDelete20130401CidrcollectionCidrCollectionIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/cidrcollection/{CidrCollectionId}', 'DELETE'] as const
}

export function getDelete20130401CidrcollectionCidrCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401CidrcollectionCidrCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .cidrcollection(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401CidrcollectionCidrCollectionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['delete']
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
  const mutationDefaults = getDelete20130401CidrcollectionCidrCollectionIdMutationOptions<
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

export function getPost20130401HostedzoneIdRrsetIndexMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/rrset/', 'POST'] as const
}

export function getPost20130401HostedzoneIdRrsetIndexMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdRrsetIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        .rrset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdRrsetIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdRrsetIndexMutationOptions<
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

export function get20130401TagsResourceTypeResourceIdQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
) {
  return ['2013-04-01', '/2013-04-01/tags/{ResourceType}/{ResourceId}', params, params2] as const
}

export function get20130401TagsResourceTypeResourceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TagsResourceTypeResourceIdQueryKey>
  >({
    queryKey: get20130401TagsResourceTypeResourceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .tags(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401TagsResourceTypeResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TagsResourceTypeResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401TagsResourceTypeResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401TagsResourceTypeResourceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TagsResourceTypeResourceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401TagsResourceTypeResourceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20130401TagsResourceTypeResourceIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/tags/{ResourceType}/{ResourceId}', 'POST'] as const
}

export function getPost20130401TagsResourceTypeResourceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TagsResourceTypeResourceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].tags(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TagsResourceTypeResourceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']>[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>>['post']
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
  const mutationDefaults = getPost20130401TagsResourceTypeResourceIdMutationOptions<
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

export function get20130401CidrcollectionQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/cidrcollection', keyArgs] as const
}

export function get20130401CidrcollectionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401CidrcollectionQueryKey>
  >({
    queryKey: get20130401CidrcollectionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].cidrcollection.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Cidrcollection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401CidrcollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401CidrcollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Cidrcollection<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401CidrcollectionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401CidrcollectionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20130401CidrcollectionMutationKey() {
  return ['2013-04-01', '/2013-04-01/cidrcollection', 'POST'] as const
}

export function getPost20130401CidrcollectionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401CidrcollectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].cidrcollection.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Cidrcollection<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['cidrcollection']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[0]
          options?: Parameters<(typeof client)['2013-04-01']['cidrcollection']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401CidrcollectionMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401HealthcheckQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/healthcheck', keyArgs] as const
}

export function get20130401HealthcheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HealthcheckQueryKey>
  >({
    queryKey: get20130401HealthcheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].healthcheck.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Healthcheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401HealthcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Healthcheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401HealthcheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20130401HealthcheckMutationKey() {
  return ['2013-04-01', '/2013-04-01/healthcheck', 'POST'] as const
}

export function getPost20130401HealthcheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HealthcheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].healthcheck.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Healthcheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheck']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[0]
          options?: Parameters<(typeof client)['2013-04-01']['healthcheck']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401HealthcheckMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401HostedzoneQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzone', keyArgs] as const
}

export function get20130401HostedzoneQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HostedzoneQueryKey>
  >({
    queryKey: get20130401HostedzoneQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].hostedzone.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Hostedzone<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401HostedzoneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Hostedzone<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401HostedzoneQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20130401HostedzoneMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone', 'POST'] as const
}

export function getPost20130401HostedzoneMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].hostedzone.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Hostedzone<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzone']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[0]
          options?: Parameters<(typeof client)['2013-04-01']['hostedzone']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401HostedzoneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401KeysigningkeyMutationKey() {
  return ['2013-04-01', '/2013-04-01/keysigningkey', 'POST'] as const
}

export function getPost20130401KeysigningkeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401KeysigningkeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].keysigningkey.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Keysigningkey<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['keysigningkey']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[0]
          options?: Parameters<(typeof client)['2013-04-01']['keysigningkey']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401KeysigningkeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function get20130401QueryloggingconfigQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/queryloggingconfig', keyArgs] as const
}

export function get20130401QueryloggingconfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401QueryloggingconfigQueryKey>
  >({
    queryKey: get20130401QueryloggingconfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].queryloggingconfig.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Queryloggingconfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401QueryloggingconfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401QueryloggingconfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Queryloggingconfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401QueryloggingconfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401QueryloggingconfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20130401QueryloggingconfigMutationKey() {
  return ['2013-04-01', '/2013-04-01/queryloggingconfig', 'POST'] as const
}

export function getPost20130401QueryloggingconfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401QueryloggingconfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].queryloggingconfig.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Queryloggingconfig<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[0]
          options?: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401QueryloggingconfigMutationOptions<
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

export function get20130401DelegationsetQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/delegationset', keyArgs] as const
}

export function get20130401DelegationsetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401DelegationsetQueryKey>
  >({
    queryKey: get20130401DelegationsetQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].delegationset.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Delegationset<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401DelegationsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401DelegationsetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Delegationset<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401DelegationsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['delegationset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401DelegationsetQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPost20130401DelegationsetMutationKey() {
  return ['2013-04-01', '/2013-04-01/delegationset', 'POST'] as const
}

export function getPost20130401DelegationsetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401DelegationsetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].delegationset.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Delegationset<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['delegationset']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[0]
          options?: Parameters<(typeof client)['2013-04-01']['delegationset']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401DelegationsetMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401TrafficpolicyMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy', 'POST'] as const
}

export function getPost20130401TrafficpolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Trafficpolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[0]
          options?: Parameters<(typeof client)['2013-04-01']['trafficpolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401TrafficpolicyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPost20130401TrafficpolicyinstanceMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance', 'POST'] as const
}

export function getPost20130401TrafficpolicyinstanceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[0]
      options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyinstanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401Trafficpolicyinstance<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[0]
          options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401TrafficpolicyinstanceMutationOptions<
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

export function getPost20130401TrafficpolicyIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}', 'POST'] as const
}

export function getPost20130401TrafficpolicyIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicy(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TrafficpolicyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>['post']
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
  const mutationDefaults = getPost20130401TrafficpolicyIdMutationOptions<TError, TOnMutateResult>(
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

export function get20130401HostedzoneIdAuthorizevpcassociationQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/hostedzone/{Id}/authorizevpcassociation',
    params,
    keyArgs,
  ] as const
}

export function get20130401HostedzoneIdAuthorizevpcassociationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HostedzoneIdAuthorizevpcassociationQueryKey>
  >({
    queryKey: get20130401HostedzoneIdAuthorizevpcassociationQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        .authorizevpcassociation.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401HostedzoneIdAuthorizevpcassociation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['authorizevpcassociation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneIdAuthorizevpcassociationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401HostedzoneIdAuthorizevpcassociationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401HostedzoneIdAuthorizevpcassociation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['authorizevpcassociation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneIdAuthorizevpcassociationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401HostedzoneIdAuthorizevpcassociationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneIdAuthorizevpcassociationMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/authorizevpcassociation', 'POST'] as const
}

export function getPost20130401HostedzoneIdAuthorizevpcassociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdAuthorizevpcassociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        .authorizevpcassociation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdAuthorizevpcassociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['authorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['authorizevpcassociation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['authorizevpcassociation']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['authorizevpcassociation']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdAuthorizevpcassociationMutationOptions<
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

export function getPost20130401KeysigningkeyHostedZoneIdNameDeactivateMutationKey() {
  return [
    '2013-04-01',
    '/2013-04-01/keysigningkey/{HostedZoneId}/{Name}/deactivate',
    'POST',
  ] as const
}

export function getPost20130401KeysigningkeyHostedZoneIdNameDeactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
          >['deactivate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['deactivate']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['deactivate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401KeysigningkeyHostedZoneIdNameDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .keysigningkey(params)(params2)
        .deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401KeysigningkeyHostedZoneIdNameDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
              >['deactivate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
            >['deactivate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['keysigningkey']>
            >['deactivate']['post']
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
  const mutationDefaults = getPost20130401KeysigningkeyHostedZoneIdNameDeactivateMutationOptions<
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

export function get20130401HealthcheckHealthCheckIdQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
) {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}', params] as const
}

export function get20130401HealthcheckHealthCheckIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HealthcheckHealthCheckIdQueryKey>
  >({
    queryKey: get20130401HealthcheckHealthCheckIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .healthcheck(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401HealthcheckHealthCheckId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckHealthCheckIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401HealthcheckHealthCheckIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401HealthcheckHealthCheckId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckHealthCheckIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401HealthcheckHealthCheckIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20130401HealthcheckHealthCheckIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}', 'POST'] as const
}

export function getPost20130401HealthcheckHealthCheckIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HealthcheckHealthCheckIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].healthcheck(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HealthcheckHealthCheckId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401HealthcheckHealthCheckIdMutationOptions<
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

export function getDelete20130401HealthcheckHealthCheckIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}', 'DELETE'] as const
}

export function getDelete20130401HealthcheckHealthCheckIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401HealthcheckHealthCheckIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].healthcheck(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401HealthcheckHealthCheckId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['healthcheck']>['delete']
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
  const mutationDefaults = getDelete20130401HealthcheckHealthCheckIdMutationOptions<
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

export function get20130401HostedzoneIdQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
) {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}', params] as const
}

export function get20130401HostedzoneIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HostedzoneIdQueryKey>
  >({
    queryKey: get20130401HostedzoneIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401HostedzoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401HostedzoneIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401HostedzoneId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401HostedzoneIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20130401HostedzoneIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}', 'POST'] as const
}

export function getPost20130401HostedzoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].hostedzone(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401HostedzoneIdMutationOptions<TError, TOnMutateResult>(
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

export function getDelete20130401HostedzoneIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}', 'DELETE'] as const
}

export function getDelete20130401HostedzoneIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401HostedzoneIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].hostedzone(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401HostedzoneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDelete20130401HostedzoneIdMutationOptions<TError, TOnMutateResult>(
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

export function getDelete20130401KeysigningkeyHostedZoneIdNameMutationKey() {
  return ['2013-04-01', '/2013-04-01/keysigningkey/{HostedZoneId}/{Name}', 'DELETE'] as const
}

export function getDelete20130401KeysigningkeyHostedZoneIdNameMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401KeysigningkeyHostedZoneIdNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .keysigningkey(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401KeysigningkeyHostedZoneIdName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['keysigningkey']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['keysigningkey']>>['delete']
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
  const mutationDefaults = getDelete20130401KeysigningkeyHostedZoneIdNameMutationOptions<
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

export function get20130401QueryloggingconfigIdQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0],
) {
  return ['2013-04-01', '/2013-04-01/queryloggingconfig/{Id}', params] as const
}

export function get20130401QueryloggingconfigIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401QueryloggingconfigIdQueryKey>
  >({
    queryKey: get20130401QueryloggingconfigIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .queryloggingconfig(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401QueryloggingconfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401QueryloggingconfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401QueryloggingconfigIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401QueryloggingconfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401QueryloggingconfigIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401QueryloggingconfigIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20130401QueryloggingconfigIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/queryloggingconfig/{Id}', 'DELETE'] as const
}

export function getDelete20130401QueryloggingconfigIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401QueryloggingconfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .queryloggingconfig(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401QueryloggingconfigId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['queryloggingconfig']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['queryloggingconfig']>['delete']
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
  const mutationDefaults = getDelete20130401QueryloggingconfigIdMutationOptions<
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

export function get20130401DelegationsetIdQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0],
) {
  return ['2013-04-01', '/2013-04-01/delegationset/{Id}', params] as const
}

export function get20130401DelegationsetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401DelegationsetIdQueryKey>
  >({
    queryKey: get20130401DelegationsetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .delegationset(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401DelegationsetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401DelegationsetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401DelegationsetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401DelegationsetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401DelegationsetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401DelegationsetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDelete20130401DelegationsetIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/delegationset/{Id}', 'DELETE'] as const
}

export function getDelete20130401DelegationsetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401DelegationsetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].delegationset(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401DelegationsetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['delegationset']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']>[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['delegationset']>['delete']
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
  const mutationDefaults = getDelete20130401DelegationsetIdMutationOptions<TError, TOnMutateResult>(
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

export function get20130401TrafficpolicyIdVersionQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
) {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}/{Version}', params, params2] as const
}

export function get20130401TrafficpolicyIdVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TrafficpolicyIdVersionQueryKey>
  >({
    queryKey: get20130401TrafficpolicyIdVersionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicy(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401TrafficpolicyIdVersion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyIdVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401TrafficpolicyIdVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401TrafficpolicyIdVersion<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyIdVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401TrafficpolicyIdVersionQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20130401TrafficpolicyIdVersionMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}/{Version}', 'POST'] as const
}

export function getPost20130401TrafficpolicyIdVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyIdVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicy(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['post']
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
  const mutationDefaults = getPost20130401TrafficpolicyIdVersionMutationOptions<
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

export function getDelete20130401TrafficpolicyIdVersionMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicy/{Id}/{Version}', 'DELETE'] as const
}

export function getDelete20130401TrafficpolicyIdVersionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401TrafficpolicyIdVersionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicy(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401TrafficpolicyIdVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicy']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicy']>>['delete']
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
  const mutationDefaults = getDelete20130401TrafficpolicyIdVersionMutationOptions<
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

export function get20130401TrafficpolicyinstanceIdQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
) {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance/{Id}', params] as const
}

export function get20130401TrafficpolicyinstanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TrafficpolicyinstanceIdQueryKey>
  >({
    queryKey: get20130401TrafficpolicyinstanceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicyinstance(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401TrafficpolicyinstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401TrafficpolicyinstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401TrafficpolicyinstanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstanceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401TrafficpolicyinstanceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20130401TrafficpolicyinstanceIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance/{Id}', 'POST'] as const
}

export function getPost20130401TrafficpolicyinstanceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TrafficpolicyinstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicyinstance(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TrafficpolicyinstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['post']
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
  const mutationDefaults = getPost20130401TrafficpolicyinstanceIdMutationOptions<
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

export function getDelete20130401TrafficpolicyinstanceIdMutationKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstance/{Id}', 'DELETE'] as const
}

export function getDelete20130401TrafficpolicyinstanceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDelete20130401TrafficpolicyinstanceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicyinstance(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDelete20130401TrafficpolicyinstanceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstance']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstance']>['delete']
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
  const mutationDefaults = getDelete20130401TrafficpolicyinstanceIdMutationOptions<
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

export function getPost20130401HostedzoneIdDeauthorizevpcassociationMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/deauthorizevpcassociation', 'POST'] as const
}

export function getPost20130401HostedzoneIdDeauthorizevpcassociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['deauthorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['2013-04-01']['hostedzone']
          >['deauthorizevpcassociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['deauthorizevpcassociation']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['deauthorizevpcassociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdDeauthorizevpcassociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        .deauthorizevpcassociation.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdDeauthorizevpcassociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['deauthorizevpcassociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['2013-04-01']['hostedzone']
              >['deauthorizevpcassociation']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['deauthorizevpcassociation']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client)['2013-04-01']['hostedzone']
            >['deauthorizevpcassociation']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdDeauthorizevpcassociationMutationOptions<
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

export function getPost20130401HostedzoneIdDisableDnssecMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/disable-dnssec', 'POST'] as const
}

export function getPost20130401HostedzoneIdDisableDnssecMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdDisableDnssecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        ['disable-dnssec'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdDisableDnssec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disable-dnssec']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdDisableDnssecMutationOptions<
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

export function getPost20130401HostedzoneIdDisassociatevpcMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/disassociatevpc', 'POST'] as const
}

export function getPost20130401HostedzoneIdDisassociatevpcMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdDisassociatevpcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        .disassociatevpc.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdDisassociatevpc<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['disassociatevpc']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdDisassociatevpcMutationOptions<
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

export function getPost20130401HostedzoneIdEnableDnssecMutationKey() {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/enable-dnssec', 'POST'] as const
}

export function getPost20130401HostedzoneIdEnableDnssecMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401HostedzoneIdEnableDnssecMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        ['enable-dnssec'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401HostedzoneIdEnableDnssec<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client)['2013-04-01']['hostedzone']>['enable-dnssec']['post']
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
  const mutationDefaults = getPost20130401HostedzoneIdEnableDnssecMutationOptions<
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

export function get20130401AccountlimitTypeQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['accountlimit']>[0],
) {
  return ['2013-04-01', '/2013-04-01/accountlimit/{Type}', params] as const
}

export function get20130401AccountlimitTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['accountlimit']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401AccountlimitTypeQueryKey>
  >({
    queryKey: get20130401AccountlimitTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .accountlimit(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401AccountlimitType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['accountlimit']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401AccountlimitTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401AccountlimitTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401AccountlimitType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['accountlimit']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401AccountlimitTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['accountlimit']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401AccountlimitTypeQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401ChangeIdQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['change']>[0],
) {
  return ['2013-04-01', '/2013-04-01/change/{Id}', params] as const
}

export function get20130401ChangeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['change']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['change']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401ChangeIdQueryKey>
  >({
    queryKey: get20130401ChangeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .change(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401ChangeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['change']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401ChangeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['change']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401ChangeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401ChangeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['change']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['change']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401ChangeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['change']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401ChangeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20130401CheckeriprangesQueryKey() {
  return ['2013-04-01', '/2013-04-01/checkeripranges'] as const
}

export function get20130401CheckeriprangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['checkeripranges']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401CheckeriprangesQueryKey>
  >({
    queryKey: get20130401CheckeriprangesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].checkeripranges.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Checkeripranges<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401CheckeriprangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['checkeripranges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401CheckeriprangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Checkeripranges<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['checkeripranges']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401CheckeriprangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['checkeripranges']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401CheckeriprangesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20130401HostedzoneIdDnssecQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
) {
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/dnssec', params] as const
}

export function get20130401HostedzoneIdDnssecQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HostedzoneIdDnssecQueryKey>
  >({
    queryKey: get20130401HostedzoneIdDnssecQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        .dnssec.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401HostedzoneIdDnssec<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneIdDnssecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401HostedzoneIdDnssecQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401HostedzoneIdDnssec<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneIdDnssecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['hostedzone']>['dnssec']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401HostedzoneIdDnssecQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401GeolocationQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/geolocation', keyArgs] as const
}

export function get20130401GeolocationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401GeolocationQueryKey>
  >({
    queryKey: get20130401GeolocationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].geolocation.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Geolocation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401GeolocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401GeolocationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Geolocation<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['geolocation']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401GeolocationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['geolocation']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401GeolocationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20130401HealthcheckcountQueryKey() {
  return ['2013-04-01', '/2013-04-01/healthcheckcount'] as const
}

export function get20130401HealthcheckcountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['healthcheckcount']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HealthcheckcountQueryKey>
  >({
    queryKey: get20130401HealthcheckcountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].healthcheckcount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Healthcheckcount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckcountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['healthcheckcount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401HealthcheckcountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Healthcheckcount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['healthcheckcount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckcountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['healthcheckcount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401HealthcheckcountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20130401HealthcheckHealthCheckIdLastfailurereasonQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
) {
  return [
    '2013-04-01',
    '/2013-04-01/healthcheck/{HealthCheckId}/lastfailurereason',
    params,
  ] as const
}

export function get20130401HealthcheckHealthCheckIdLastfailurereasonQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HealthcheckHealthCheckIdLastfailurereasonQueryKey>
  >({
    queryKey: get20130401HealthcheckHealthCheckIdLastfailurereasonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .healthcheck(params)
        .lastfailurereason.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401HealthcheckHealthCheckIdLastfailurereason<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckHealthCheckIdLastfailurereasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401HealthcheckHealthCheckIdLastfailurereasonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401HealthcheckHealthCheckIdLastfailurereason<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckHealthCheckIdLastfailurereasonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['lastfailurereason']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401HealthcheckHealthCheckIdLastfailurereasonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401HealthcheckHealthCheckIdStatusQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
) {
  return ['2013-04-01', '/2013-04-01/healthcheck/{HealthCheckId}/status', params] as const
}

export function get20130401HealthcheckHealthCheckIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HealthcheckHealthCheckIdStatusQueryKey>
  >({
    queryKey: get20130401HealthcheckHealthCheckIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .healthcheck(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401HealthcheckHealthCheckIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckHealthCheckIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401HealthcheckHealthCheckIdStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401HealthcheckHealthCheckIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['healthcheck']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HealthcheckHealthCheckIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['healthcheck']>['status']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401HealthcheckHealthCheckIdStatusQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401HostedzonecountQueryKey() {
  return ['2013-04-01', '/2013-04-01/hostedzonecount'] as const
}

export function get20130401HostedzonecountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['hostedzonecount']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HostedzonecountQueryKey>
  >({
    queryKey: get20130401HostedzonecountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].hostedzonecount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Hostedzonecount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzonecountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['hostedzonecount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401HostedzonecountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Hostedzonecount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonecount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzonecountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['hostedzonecount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401HostedzonecountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20130401HostedzonelimitIdTypeQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0],
) {
  return ['2013-04-01', '/2013-04-01/hostedzonelimit/{Id}/{Type}', params, params2] as const
}

export function get20130401HostedzonelimitIdTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HostedzonelimitIdTypeQueryKey>
  >({
    queryKey: get20130401HostedzonelimitIdTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzonelimit(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401HostedzonelimitIdType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzonelimitIdTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401HostedzonelimitIdTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401HostedzonelimitIdType<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzonelimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzonelimitIdTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzonelimit']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401HostedzonelimitIdTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401ReusabledelegationsetlimitIdTypeQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0],
) {
  return [
    '2013-04-01',
    '/2013-04-01/reusabledelegationsetlimit/{Id}/{Type}',
    params,
    params2,
  ] as const
}

export function get20130401ReusabledelegationsetlimitIdTypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401ReusabledelegationsetlimitIdTypeQueryKey>
  >({
    queryKey: get20130401ReusabledelegationsetlimitIdTypeQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .reusabledelegationsetlimit(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401ReusabledelegationsetlimitIdType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401ReusabledelegationsetlimitIdTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401ReusabledelegationsetlimitIdTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401ReusabledelegationsetlimitIdType<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>[0],
  params2: Parameters<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401ReusabledelegationsetlimitIdTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['reusabledelegationsetlimit']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401ReusabledelegationsetlimitIdTypeQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401TrafficpolicyinstancecountQueryKey() {
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstancecount'] as const
}

export function get20130401TrafficpolicyinstancecountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TrafficpolicyinstancecountQueryKey>
  >({
    queryKey: get20130401TrafficpolicyinstancecountQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstancecount.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Trafficpolicyinstancecount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstancecountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401TrafficpolicyinstancecountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401Trafficpolicyinstancecount<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstancecountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstancecount']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401TrafficpolicyinstancecountQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401CidrcollectionCidrCollectionIdCidrblocksQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/cidrcollection/{CidrCollectionId}/cidrblocks',
    params,
    keyArgs,
  ] as const
}

export function get20130401CidrcollectionCidrCollectionIdCidrblocksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401CidrcollectionCidrCollectionIdCidrblocksQueryKey>
  >({
    queryKey: get20130401CidrcollectionCidrCollectionIdCidrblocksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .cidrcollection(params)
        .cidrblocks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401CidrcollectionCidrCollectionIdCidrblocks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401CidrcollectionCidrCollectionIdCidrblocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401CidrcollectionCidrCollectionIdCidrblocksQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401CidrcollectionCidrCollectionIdCidrblocks<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['cidrcollection']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401CidrcollectionCidrCollectionIdCidrblocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['cidrcollection']>['cidrblocks']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401CidrcollectionCidrCollectionIdCidrblocksQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401GeolocationsQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/geolocations', keyArgs] as const
}

export function get20130401GeolocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401GeolocationsQueryKey>
  >({
    queryKey: get20130401GeolocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].geolocations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Geolocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401GeolocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401GeolocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Geolocations<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['geolocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401GeolocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['geolocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401GeolocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20130401HostedzonesbynameQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzonesbyname', keyArgs] as const
}

export function get20130401HostedzonesbynameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HostedzonesbynameQueryKey>
  >({
    queryKey: get20130401HostedzonesbynameQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].hostedzonesbyname.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Hostedzonesbyname<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzonesbynameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401HostedzonesbynameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Hostedzonesbyname<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzonesbynameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['hostedzonesbyname']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401HostedzonesbynameQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20130401HostedzonesbyvpcVpcidVpcregionQueryKey(
  options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzonesbyvpc#vpcid&vpcregion', keyArgs] as const
}

export function get20130401HostedzonesbyvpcVpcidVpcregionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HostedzonesbyvpcVpcidVpcregionQueryKey>
  >({
    queryKey: get20130401HostedzonesbyvpcVpcidVpcregionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401HostedzonesbyvpcVpcidVpcregion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzonesbyvpcVpcidVpcregionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get20130401HostedzonesbyvpcVpcidVpcregionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401HostedzonesbyvpcVpcidVpcregion<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzonesbyvpcVpcidVpcregionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['2013-04-01']['hostedzonesbyvpc#vpcid&vpcregion']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get20130401HostedzonesbyvpcVpcidVpcregionQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401HostedzoneIdRrsetQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/hostedzone/{Id}/rrset', params, keyArgs] as const
}

export function get20130401HostedzoneIdRrsetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401HostedzoneIdRrsetQueryKey>
  >({
    queryKey: get20130401HostedzoneIdRrsetQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .hostedzone(params)
        .rrset.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401HostedzoneIdRrset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneIdRrsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401HostedzoneIdRrsetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401HostedzoneIdRrset<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['hostedzone']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401HostedzoneIdRrsetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2013-04-01']['hostedzone']>['rrset']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401HostedzoneIdRrsetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPost20130401TagsResourceTypeMutationKey() {
  return ['2013-04-01', '/2013-04-01/tags/{ResourceType}', 'POST'] as const
}

export function getPost20130401TagsResourceTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['2013-04-01']['tags']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20130401TagsResourceTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2013-04-01'].tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20130401TagsResourceType<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2013-04-01']['tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[0]
          options?: Parameters<ReturnType<(typeof client)['2013-04-01']['tags']>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPost20130401TagsResourceTypeMutationOptions<TError, TOnMutateResult>(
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

export function get20130401TrafficpoliciesQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicies', keyArgs] as const
}

export function get20130401TrafficpoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TrafficpoliciesQueryKey>
  >({
    queryKey: get20130401TrafficpoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Trafficpolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20130401TrafficpoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20130401Trafficpolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['trafficpolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20130401TrafficpoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20130401TrafficpolicyinstancesQueryKey(
  options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstances', keyArgs] as const
}

export function get20130401TrafficpolicyinstancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TrafficpolicyinstancesQueryKey>
  >({
    queryKey: get20130401TrafficpolicyinstancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstances.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function use20130401Trafficpolicyinstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401TrafficpolicyinstancesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401Trafficpolicyinstances<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['2013-04-01']['trafficpolicyinstances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401TrafficpolicyinstancesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401TrafficpolicyinstancesHostedzoneIdQueryKey(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicyinstances/hostedzone#id', keyArgs] as const
}

export function get20130401TrafficpolicyinstancesHostedzoneIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TrafficpolicyinstancesHostedzoneIdQueryKey>
  >({
    queryKey: get20130401TrafficpolicyinstancesHostedzoneIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstances[
        'hostedzone#id'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401TrafficpolicyinstancesHostedzoneId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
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
              (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstancesHostedzoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get20130401TrafficpolicyinstancesHostedzoneIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401TrafficpolicyinstancesHostedzoneId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']>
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
              (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstancesHostedzoneIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-04-01']['trafficpolicyinstances']['hostedzone#id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get20130401TrafficpolicyinstancesHostedzoneIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryKey(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/trafficpolicyinstances/trafficpolicy#id&version',
    keyArgs,
  ] as const
}

export function get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryKey>
  >({
    queryKey: get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'].trafficpolicyinstances[
        'trafficpolicy#id&version'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401TrafficpolicyinstancesTrafficpolicyIdVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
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
              (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401TrafficpolicyinstancesTrafficpolicyIdVersion<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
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
              (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-04-01']['trafficpolicyinstances']['trafficpolicy#id&version']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get20130401TrafficpolicyinstancesTrafficpolicyIdVersionQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401TrafficpoliciesIdVersionsQueryKey(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['2013-04-01', '/2013-04-01/trafficpolicies/{Id}/versions', params, keyArgs] as const
}

export function get20130401TrafficpoliciesIdVersionsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TrafficpoliciesIdVersionsQueryKey>
  >({
    queryKey: get20130401TrafficpoliciesIdVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01']
        .trafficpolicies(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401TrafficpoliciesIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpoliciesIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20130401TrafficpoliciesIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401TrafficpoliciesIdVersions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2013-04-01']['trafficpolicies']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TrafficpoliciesIdVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['2013-04-01']['trafficpolicies']>['versions']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20130401TrafficpoliciesIdVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryKey(
  options: Parameters<
    (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2013-04-01',
    '/2013-04-01/testdnsanswer#hostedzoneid&recordname&recordtype',
    keyArgs,
  ] as const
}

export function get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryKey>
  >({
    queryKey: get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2013-04-01'][
        'testdnsanswer#hostedzoneid&recordname&recordtype'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20130401TestdnsanswerHostedzoneidRecordnameRecordtype<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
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
              (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20130401TestdnsanswerHostedzoneidRecordnameRecordtype<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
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
              (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['2013-04-01']['testdnsanswer#hostedzoneid&recordname&recordtype']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}
