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

export function getV20180820Key() {
  return ['v20180820'] as const
}

export function getPutV20180820BucketNameMutationKey() {
  return ['v20180820', '/v20180820/bucket/{name}', 'PUT'] as const
}

export function getPutV20180820BucketNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20180820.bucket>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v20180820.bucket>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820BucketNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820.bucket(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820BucketName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v20180820.bucket>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v20180820.bucket>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v20180820.bucket>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV20180820BucketNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV20180820JobsXAmzAccountIdQueryKey(
  options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/jobs#x-amz-account-id', keyArgs] as const
}

export function getV20180820JobsXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820JobsXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820JobsXAmzAccountIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820['jobs#x-amz-account-id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820JobsXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820JobsXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV20180820JobsXAmzAccountIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV20180820JobsXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820JobsXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV20180820JobsXAmzAccountIdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV20180820JobsXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/jobs#x-amz-account-id', 'POST'] as const
}

export function getPostV20180820JobsXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[0]
      options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV20180820JobsXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820['jobs#x-amz-account-id'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV20180820JobsXAmzAccountId<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[0]
          options: Parameters<(typeof client.v20180820)['jobs#x-amz-account-id']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV20180820JobsXAmzAccountIdMutationOptions<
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

export function getPostV20180820AsyncRequestsMrapCreateXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/async-requests/mrap/create#x-amz-account-id', 'POST'] as const
}

export function getPostV20180820AsyncRequestsMrapCreateXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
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
          (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
      >[0]
      options: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV20180820AsyncRequestsMrapCreateXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820['async-requests'].mrap[
        'create#x-amz-account-id'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV20180820AsyncRequestsMrapCreateXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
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
              (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
          >[0]
          options: Parameters<
            (typeof client.v20180820)['async-requests']['mrap']['create#x-amz-account-id']['post']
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
  const mutationDefaults = getPostV20180820AsyncRequestsMrapCreateXAmzAccountIdMutationOptions<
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

export function getV20180820AccesspointNamePolicyXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
) {
  return ['v20180820', '/v20180820/accesspoint/{name}/policy#x-amz-account-id', params] as const
}

export function getV20180820AccesspointNamePolicyXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820AccesspointNamePolicyXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820AccesspointNamePolicyXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .accesspoint(params)
        ['policy#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820AccesspointNamePolicyXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointNamePolicyXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820AccesspointNamePolicyXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820AccesspointNamePolicyXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointNamePolicyXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820AccesspointNamePolicyXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820AccesspointNamePolicyXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/accesspoint/{name}/policy#x-amz-account-id', 'PUT'] as const
}

export function getPutV20180820AccesspointNamePolicyXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.accesspoint>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820AccesspointNamePolicyXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .accesspoint(params)
        ['policy#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820AccesspointNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['put']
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
  const mutationDefaults = getPutV20180820AccesspointNamePolicyXAmzAccountIdMutationOptions<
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

export function getDeleteV20180820AccesspointNamePolicyXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/accesspoint/{name}/policy#x-amz-account-id', 'DELETE'] as const
}

export function getDeleteV20180820AccesspointNamePolicyXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.accesspoint>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20180820AccesspointNamePolicyXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .accesspoint(params)
        ['policy#x-amz-account-id'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20180820AccesspointNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.accesspoint>['policy#x-amz-account-id']['delete']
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
  const mutationDefaults = getDeleteV20180820AccesspointNamePolicyXAmzAccountIdMutationOptions<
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

export function getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
) {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/policy#x-amz-account-id',
    params,
  ] as const
}

export function getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.accesspointforobjectlambda>['policy#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .accesspointforobjectlambda(params)
        ['policy#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['policy#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['policy#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['policy#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['policy#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/policy#x-amz-account-id',
    'PUT',
  ] as const
}

export function getPutV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .accesspointforobjectlambda(params)
        ['policy#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['policy#x-amz-account-id']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['put']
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
    getPutV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdMutationOptions<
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

export function getDeleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/policy#x-amz-account-id',
    'DELETE',
  ] as const
}

export function getDeleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policy#x-amz-account-id']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .accesspointforobjectlambda(params)
        ['policy#x-amz-account-id'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policy#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['policy#x-amz-account-id']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['delete']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['policy#x-amz-account-id']['delete']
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
    getDeleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountIdMutationOptions<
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

export function getV20180820BucketNameLifecycleconfigurationXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return [
    'v20180820',
    '/v20180820/bucket/{name}/lifecycleconfiguration#x-amz-account-id',
    params,
  ] as const
}

export function getV20180820BucketNameLifecycleconfigurationXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820BucketNameLifecycleconfigurationXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820BucketNameLifecycleconfigurationXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['lifecycleconfiguration#x-amz-account-id'].get({
          ...options,
          fetch: { ...options.fetch, signal },
        })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820BucketNameLifecycleconfigurationXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.bucket
              >['lifecycleconfiguration#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNameLifecycleconfigurationXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820BucketNameLifecycleconfigurationXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820BucketNameLifecycleconfigurationXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.bucket
              >['lifecycleconfiguration#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNameLifecycleconfigurationXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820BucketNameLifecycleconfigurationXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820BucketNameLifecycleconfigurationXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/bucket/{name}/lifecycleconfiguration#x-amz-account-id',
    'PUT',
  ] as const
}

export function getPutV20180820BucketNameLifecycleconfigurationXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820BucketNameLifecycleconfigurationXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['lifecycleconfiguration#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820BucketNameLifecycleconfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['lifecycleconfiguration#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.bucket
              >['lifecycleconfiguration#x-amz-account-id']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['put']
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
    getPutV20180820BucketNameLifecycleconfigurationXAmzAccountIdMutationOptions<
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

export function getDeleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/bucket/{name}/lifecycleconfiguration#x-amz-account-id',
    'DELETE',
  ] as const
}

export function getDeleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.bucket
        >['lifecycleconfiguration#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.bucket
          >['lifecycleconfiguration#x-amz-account-id']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.v20180820.bucket
        >['lifecycleconfiguration#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.v20180820.bucket
        >['lifecycleconfiguration#x-amz-account-id']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['lifecycleconfiguration#x-amz-account-id'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20180820BucketNameLifecycleconfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.bucket
        >['lifecycleconfiguration#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.bucket
              >['lifecycleconfiguration#x-amz-account-id']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['delete']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.v20180820.bucket
            >['lifecycleconfiguration#x-amz-account-id']['delete']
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
    getDeleteV20180820BucketNameLifecycleconfigurationXAmzAccountIdMutationOptions<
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

export function getV20180820BucketNamePolicyXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return ['v20180820', '/v20180820/bucket/{name}/policy#x-amz-account-id', params] as const
}

export function getV20180820BucketNamePolicyXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820BucketNamePolicyXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820BucketNamePolicyXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['policy#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820BucketNamePolicyXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNamePolicyXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820BucketNamePolicyXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820BucketNamePolicyXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNamePolicyXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820BucketNamePolicyXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820BucketNamePolicyXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/bucket/{name}/policy#x-amz-account-id', 'PUT'] as const
}

export function getPutV20180820BucketNamePolicyXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820BucketNamePolicyXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['policy#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820BucketNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['put']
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
  const mutationDefaults = getPutV20180820BucketNamePolicyXAmzAccountIdMutationOptions<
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

export function getDeleteV20180820BucketNamePolicyXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/bucket/{name}/policy#x-amz-account-id', 'DELETE'] as const
}

export function getDeleteV20180820BucketNamePolicyXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20180820BucketNamePolicyXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['policy#x-amz-account-id'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20180820BucketNamePolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.bucket>['policy#x-amz-account-id']['delete']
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
  const mutationDefaults = getDeleteV20180820BucketNamePolicyXAmzAccountIdMutationOptions<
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

export function getV20180820BucketNameReplicationXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return ['v20180820', '/v20180820/bucket/{name}/replication#x-amz-account-id', params] as const
}

export function getV20180820BucketNameReplicationXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820BucketNameReplicationXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820BucketNameReplicationXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['replication#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820BucketNameReplicationXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNameReplicationXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820BucketNameReplicationXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820BucketNameReplicationXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNameReplicationXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820BucketNameReplicationXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820BucketNameReplicationXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/bucket/{name}/replication#x-amz-account-id', 'PUT'] as const
}

export function getPutV20180820BucketNameReplicationXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820BucketNameReplicationXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['replication#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820BucketNameReplicationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['put']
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
  const mutationDefaults = getPutV20180820BucketNameReplicationXAmzAccountIdMutationOptions<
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

export function getDeleteV20180820BucketNameReplicationXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/bucket/{name}/replication#x-amz-account-id', 'DELETE'] as const
}

export function getDeleteV20180820BucketNameReplicationXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20180820BucketNameReplicationXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['replication#x-amz-account-id'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20180820BucketNameReplicationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.bucket>['replication#x-amz-account-id']['delete']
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
  const mutationDefaults = getDeleteV20180820BucketNameReplicationXAmzAccountIdMutationOptions<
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

export function getV20180820BucketNameTaggingXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return ['v20180820', '/v20180820/bucket/{name}/tagging#x-amz-account-id', params] as const
}

export function getV20180820BucketNameTaggingXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820BucketNameTaggingXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820BucketNameTaggingXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['tagging#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820BucketNameTaggingXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNameTaggingXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820BucketNameTaggingXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820BucketNameTaggingXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNameTaggingXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820BucketNameTaggingXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820BucketNameTaggingXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/bucket/{name}/tagging#x-amz-account-id', 'PUT'] as const
}

export function getPutV20180820BucketNameTaggingXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820BucketNameTaggingXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['tagging#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820BucketNameTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['put']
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
  const mutationDefaults = getPutV20180820BucketNameTaggingXAmzAccountIdMutationOptions<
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

export function getDeleteV20180820BucketNameTaggingXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/bucket/{name}/tagging#x-amz-account-id', 'DELETE'] as const
}

export function getDeleteV20180820BucketNameTaggingXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20180820BucketNameTaggingXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['tagging#x-amz-account-id'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20180820BucketNameTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.bucket>['tagging#x-amz-account-id']['delete']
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
  const mutationDefaults = getDeleteV20180820BucketNameTaggingXAmzAccountIdMutationOptions<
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

export function getV20180820JobsIdTaggingXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.jobs>[0],
) {
  return ['v20180820', '/v20180820/jobs/{id}/tagging#x-amz-account-id', params] as const
}

export function getV20180820JobsIdTaggingXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820JobsIdTaggingXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820JobsIdTaggingXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .jobs(params)
        ['tagging#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820JobsIdTaggingXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820JobsIdTaggingXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820JobsIdTaggingXAmzAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820JobsIdTaggingXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820JobsIdTaggingXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820JobsIdTaggingXAmzAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820JobsIdTaggingXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/jobs/{id}/tagging#x-amz-account-id', 'PUT'] as const
}

export function getPutV20180820JobsIdTaggingXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820JobsIdTaggingXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .jobs(params)
        ['tagging#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820JobsIdTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['put']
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
  const mutationDefaults = getPutV20180820JobsIdTaggingXAmzAccountIdMutationOptions<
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

export function getDeleteV20180820JobsIdTaggingXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/jobs/{id}/tagging#x-amz-account-id', 'DELETE'] as const
}

export function getDeleteV20180820JobsIdTaggingXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20180820JobsIdTaggingXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .jobs(params)
        ['tagging#x-amz-account-id'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20180820JobsIdTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.jobs>['tagging#x-amz-account-id']['delete']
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
  const mutationDefaults = getDeleteV20180820JobsIdTaggingXAmzAccountIdMutationOptions<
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

export function getPostV20180820AsyncRequestsMrapDeleteXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/async-requests/mrap/delete#x-amz-account-id', 'POST'] as const
}

export function getPostV20180820AsyncRequestsMrapDeleteXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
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
          (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
      >[0]
      options: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV20180820AsyncRequestsMrapDeleteXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820['async-requests'].mrap[
        'delete#x-amz-account-id'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV20180820AsyncRequestsMrapDeleteXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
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
              (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
          >[0]
          options: Parameters<
            (typeof client.v20180820)['async-requests']['mrap']['delete#x-amz-account-id']['post']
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
  const mutationDefaults = getPostV20180820AsyncRequestsMrapDeleteXAmzAccountIdMutationOptions<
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

export function getV20180820ConfigurationPublicAccessBlockXAmzAccountIdQueryKey() {
  return ['v20180820', '/v20180820/configuration/publicAccessBlock#x-amz-account-id'] as const
}

export function getV20180820ConfigurationPublicAccessBlockXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820ConfigurationPublicAccessBlockXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820ConfigurationPublicAccessBlockXAmzAccountIdQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820.configuration[
        'publicAccessBlock#x-amz-account-id'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820ConfigurationPublicAccessBlockXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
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
              (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820ConfigurationPublicAccessBlockXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820ConfigurationPublicAccessBlockXAmzAccountIdQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820ConfigurationPublicAccessBlockXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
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
              (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820ConfigurationPublicAccessBlockXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820ConfigurationPublicAccessBlockXAmzAccountIdQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820ConfigurationPublicAccessBlockXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    'PUT',
  ] as const
}

export function getPutV20180820ConfigurationPublicAccessBlockXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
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
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820ConfigurationPublicAccessBlockXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820.configuration[
        'publicAccessBlock#x-amz-account-id'
      ].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820ConfigurationPublicAccessBlockXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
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
              (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['put']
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
    getPutV20180820ConfigurationPublicAccessBlockXAmzAccountIdMutationOptions<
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

export function getDeleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/configuration/publicAccessBlock#x-amz-account-id',
    'DELETE',
  ] as const
}

export function getDeleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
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
          (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820.configuration[
        'publicAccessBlock#x-amz-account-id'
      ].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20180820ConfigurationPublicAccessBlockXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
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
              (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
          >[0]
          options: Parameters<
            (typeof client.v20180820.configuration)['publicAccessBlock#x-amz-account-id']['delete']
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
    getDeleteV20180820ConfigurationPublicAccessBlockXAmzAccountIdMutationOptions<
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

export function getV20180820StoragelensStoragelensidTaggingXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.storagelens>[0],
) {
  return [
    'v20180820',
    '/v20180820/storagelens/{storagelensid}/tagging#x-amz-account-id',
    params,
  ] as const
}

export function getV20180820StoragelensStoragelensidTaggingXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.storagelens>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820StoragelensStoragelensidTaggingXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820StoragelensStoragelensidTaggingXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .storagelens(params)
        ['tagging#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820StoragelensStoragelensidTaggingXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.storagelens>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820StoragelensStoragelensidTaggingXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820StoragelensStoragelensidTaggingXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820StoragelensStoragelensidTaggingXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.storagelens>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820StoragelensStoragelensidTaggingXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820StoragelensStoragelensidTaggingXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820StoragelensStoragelensidTaggingXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/storagelens/{storagelensid}/tagging#x-amz-account-id',
    'PUT',
  ] as const
}

export function getPutV20180820StoragelensStoragelensidTaggingXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.storagelens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820StoragelensStoragelensidTaggingXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .storagelens(params)
        ['tagging#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820StoragelensStoragelensidTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.storagelens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['put']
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
    getPutV20180820StoragelensStoragelensidTaggingXAmzAccountIdMutationOptions<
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

export function getDeleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/storagelens/{storagelensid}/tagging#x-amz-account-id',
    'DELETE',
  ] as const
}

export function getDeleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.storagelens>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .storagelens(params)
        ['tagging#x-amz-account-id'].delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV20180820StoragelensStoragelensidTaggingXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.storagelens>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.storagelens>['tagging#x-amz-account-id']['delete']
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
    getDeleteV20180820StoragelensStoragelensidTaggingXAmzAccountIdMutationOptions<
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

export function getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
) {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/configuration#x-amz-account-id',
    params,
  ] as const
}

export function getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: Parameters<
    ReturnType<
      typeof client.v20180820.accesspointforobjectlambda
    >['configuration#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['configuration#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .accesspointforobjectlambda(params)
        ['configuration#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['configuration#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['configuration#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['configuration#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['configuration#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/configuration#x-amz-account-id',
    'PUT',
  ] as const
}

export function getPutV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['configuration#x-amz-account-id']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPutV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .accesspointforobjectlambda(params)
        ['configuration#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['configuration#x-amz-account-id']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['configuration#x-amz-account-id']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['configuration#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.v20180820.accesspointforobjectlambda
            >['configuration#x-amz-account-id']['put']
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
    getPutV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountIdMutationOptions<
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

export function getV20180820AccesspointNamePolicyStatusXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
) {
  return [
    'v20180820',
    '/v20180820/accesspoint/{name}/policyStatus#x-amz-account-id',
    params,
  ] as const
}

export function getV20180820AccesspointNamePolicyStatusXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820AccesspointNamePolicyStatusXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820AccesspointNamePolicyStatusXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .accesspoint(params)
        ['policyStatus#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820AccesspointNamePolicyStatusXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspoint
              >['policyStatus#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointNamePolicyStatusXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820AccesspointNamePolicyStatusXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820AccesspointNamePolicyStatusXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspoint>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspoint
              >['policyStatus#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointNamePolicyStatusXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.accesspoint>['policyStatus#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820AccesspointNamePolicyStatusXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
) {
  return [
    'v20180820',
    '/v20180820/accesspointforobjectlambda/{name}/policyStatus#x-amz-account-id',
    params,
  ] as const
}

export function getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policyStatus#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: Parameters<
    ReturnType<
      typeof client.v20180820.accesspointforobjectlambda
    >['policyStatus#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.accesspointforobjectlambda
          >['policyStatus#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .accesspointforobjectlambda(params)
        ['policyStatus#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policyStatus#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['policyStatus#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['policyStatus#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policyStatus#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.accesspointforobjectlambda
        >['policyStatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.accesspointforobjectlambda>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.accesspointforobjectlambda
              >['policyStatus#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        typeof client.v20180820.accesspointforobjectlambda
      >['policyStatus#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV20180820BucketNameVersioningXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.bucket>[0],
) {
  return ['v20180820', '/v20180820/bucket/{name}/versioning#x-amz-account-id', params] as const
}

export function getV20180820BucketNameVersioningXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820BucketNameVersioningXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820BucketNameVersioningXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['versioning#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820BucketNameVersioningXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNameVersioningXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820BucketNameVersioningXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820BucketNameVersioningXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketNameVersioningXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820BucketNameVersioningXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV20180820BucketNameVersioningXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/bucket/{name}/versioning#x-amz-account-id', 'PUT'] as const
}

export function getPutV20180820BucketNameVersioningXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.bucket>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV20180820BucketNameVersioningXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .bucket(params)
        ['versioning#x-amz-account-id'].put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV20180820BucketNameVersioningXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.bucket>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.bucket>['versioning#x-amz-account-id']['put']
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
  const mutationDefaults = getPutV20180820BucketNameVersioningXAmzAccountIdMutationOptions<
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

export function getV20180820MrapInstancesNamePolicyXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
) {
  return ['v20180820', '/v20180820/mrap/instances/{name}/policy#x-amz-account-id', params] as const
}

export function getV20180820MrapInstancesNamePolicyXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820MrapInstancesNamePolicyXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820MrapInstancesNamePolicyXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820.mrap
        .instances(params)
        ['policy#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820MrapInstancesNamePolicyXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820MrapInstancesNamePolicyXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820MrapInstancesNamePolicyXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820MrapInstancesNamePolicyXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820MrapInstancesNamePolicyXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['policy#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820MrapInstancesNamePolicyXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV20180820MrapInstancesNamePolicystatusXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
) {
  return [
    'v20180820',
    '/v20180820/mrap/instances/{name}/policystatus#x-amz-account-id',
    params,
  ] as const
}

export function getV20180820MrapInstancesNamePolicystatusXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820MrapInstancesNamePolicystatusXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820MrapInstancesNamePolicystatusXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820.mrap
        .instances(params)
        ['policystatus#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820MrapInstancesNamePolicystatusXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.mrap.instances
              >['policystatus#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820MrapInstancesNamePolicystatusXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820MrapInstancesNamePolicystatusXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820MrapInstancesNamePolicystatusXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.mrap.instances
              >['policystatus#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820MrapInstancesNamePolicystatusXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['policystatus#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820MrapInstancesNamePolicystatusXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV20180820MrapInstancesMrapRoutesXAmzAccountIdQueryKey(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
) {
  return ['v20180820', '/v20180820/mrap/instances/{mrap}/routes#x-amz-account-id', params] as const
}

export function getV20180820MrapInstancesMrapRoutesXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: Parameters<
    ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820MrapInstancesMrapRoutesXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820MrapInstancesMrapRoutesXAmzAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820.mrap
        .instances(params)
        ['routes#x-amz-account-id'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820MrapInstancesMrapRoutesXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820MrapInstancesMrapRoutesXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820MrapInstancesMrapRoutesXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820MrapInstancesMrapRoutesXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820MrapInstancesMrapRoutesXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820MrapInstancesMrapRoutesXAmzAccountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPatchV20180820MrapInstancesMrapRoutesXAmzAccountIdMutationKey() {
  return ['v20180820', '/v20180820/mrap/instances/{mrap}/routes#x-amz-account-id', 'PATCH'] as const
}

export function getPatchV20180820MrapInstancesMrapRoutesXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.mrap.instances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV20180820MrapInstancesMrapRoutesXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820.mrap
        .instances(params)
        ['routes#x-amz-account-id'].patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV20180820MrapInstancesMrapRoutesXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.mrap.instances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.mrap.instances>['routes#x-amz-account-id']['patch']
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
  const mutationDefaults = getPatchV20180820MrapInstancesMrapRoutesXAmzAccountIdMutationOptions<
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

export function getV20180820AccesspointXAmzAccountIdQueryKey(
  options: Parameters<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/accesspoint#x-amz-account-id', keyArgs] as const
}

export function getV20180820AccesspointXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820AccesspointXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820AccesspointXAmzAccountIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820['accesspoint#x-amz-account-id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820AccesspointXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820AccesspointXAmzAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820AccesspointXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820)['accesspoint#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820AccesspointXAmzAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV20180820AccesspointforobjectlambdaXAmzAccountIdQueryKey(
  options: Parameters<
    (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/accesspointforobjectlambda#x-amz-account-id', keyArgs] as const
}

export function getV20180820AccesspointforobjectlambdaXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<
    (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820AccesspointforobjectlambdaXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820AccesspointforobjectlambdaXAmzAccountIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820[
        'accesspointforobjectlambda#x-amz-account-id'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820AccesspointforobjectlambdaXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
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
              (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointforobjectlambdaXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820AccesspointforobjectlambdaXAmzAccountIdQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820AccesspointforobjectlambdaXAmzAccountId<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']>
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
              (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820AccesspointforobjectlambdaXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client.v20180820)['accesspointforobjectlambda#x-amz-account-id']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820AccesspointforobjectlambdaXAmzAccountIdQueryOptions<TData, TError>(
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV20180820MrapInstancesXAmzAccountIdQueryKey(
  options: Parameters<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/mrap/instances#x-amz-account-id', keyArgs] as const
}

export function getV20180820MrapInstancesXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820MrapInstancesXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820MrapInstancesXAmzAccountIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820.mrap['instances#x-amz-account-id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820MrapInstancesXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820MrapInstancesXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820MrapInstancesXAmzAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820MrapInstancesXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>
    >['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820MrapInstancesXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820.mrap)['instances#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820MrapInstancesXAmzAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV20180820BucketXAmzAccountIdQueryKey(
  options: Parameters<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/bucket#x-amz-account-id', keyArgs] as const
}

export function getV20180820BucketXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820BucketXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820BucketXAmzAccountIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820['bucket#x-amz-account-id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820BucketXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820BucketXAmzAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820BucketXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820BucketXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820)['bucket#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820BucketXAmzAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV20180820StoragelensXAmzAccountIdQueryKey(
  options: Parameters<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v20180820', '/v20180820/storagelens#x-amz-account-id', keyArgs] as const
}

export function getV20180820StoragelensXAmzAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV20180820StoragelensXAmzAccountIdQueryKey>
  >({
    queryKey: getV20180820StoragelensXAmzAccountIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v20180820['storagelens#x-amz-account-id'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV20180820StoragelensXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820StoragelensXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV20180820StoragelensXAmzAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV20180820StoragelensXAmzAccountId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV20180820StoragelensXAmzAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v20180820)['storagelens#x-amz-account-id']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV20180820StoragelensXAmzAccountIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdMutationKey() {
  return [
    'v20180820',
    '/v20180820/async-requests/mrap/put-policy#x-amz-account-id',
    'POST',
  ] as const
}

export function getPostV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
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
          (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
      >[0]
      options: Parameters<
        (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820['async-requests'].mrap[
        'put-policy#x-amz-account-id'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV20180820AsyncRequestsMrapPutPolicyXAmzAccountId<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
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
              (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
          >[0]
          options: Parameters<
            (typeof client.v20180820)['async-requests']['mrap']['put-policy#x-amz-account-id']['post']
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
  const mutationDefaults = getPostV20180820AsyncRequestsMrapPutPolicyXAmzAccountIdMutationOptions<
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

export function getPostV20180820JobsIdPriorityXAmzAccountIdPriorityMutationKey() {
  return ['v20180820', '/v20180820/jobs/{id}/priority#x-amz-account-id&priority', 'POST'] as const
}

export function getPostV20180820JobsIdPriorityXAmzAccountIdPriorityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
      >[0]
      options: Parameters<
        ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV20180820JobsIdPriorityXAmzAccountIdPriorityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .jobs(params)
        ['priority#x-amz-account-id&priority'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV20180820JobsIdPriorityXAmzAccountIdPriority<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
          >[0]
          options: Parameters<
            ReturnType<typeof client.v20180820.jobs>['priority#x-amz-account-id&priority']['post']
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
  const mutationDefaults = getPostV20180820JobsIdPriorityXAmzAccountIdPriorityMutationOptions<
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

export function getPostV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusMutationKey() {
  return [
    'v20180820',
    '/v20180820/jobs/{id}/status#x-amz-account-id&requestedJobStatus',
    'POST',
  ] as const
}

export function getPostV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.jobs
        >['status#x-amz-account-id&requestedJobStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v20180820.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            typeof client.v20180820.jobs
          >['status#x-amz-account-id&requestedJobStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          typeof client.v20180820.jobs
        >['status#x-amz-account-id&requestedJobStatus']['post']
      >[0]
      options: Parameters<
        ReturnType<
          typeof client.v20180820.jobs
        >['status#x-amz-account-id&requestedJobStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v20180820
        .jobs(params)
        ['status#x-amz-account-id&requestedJobStatus'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV20180820JobsIdStatusXAmzAccountIdRequestedJobStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v20180820.jobs
        >['status#x-amz-account-id&requestedJobStatus']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v20180820.jobs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.v20180820.jobs
              >['status#x-amz-account-id&requestedJobStatus']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              typeof client.v20180820.jobs
            >['status#x-amz-account-id&requestedJobStatus']['post']
          >[0]
          options: Parameters<
            ReturnType<
              typeof client.v20180820.jobs
            >['status#x-amz-account-id&requestedJobStatus']['post']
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
    getPostV20180820JobsIdStatusXAmzAccountIdRequestedJobStatusMutationOptions<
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
