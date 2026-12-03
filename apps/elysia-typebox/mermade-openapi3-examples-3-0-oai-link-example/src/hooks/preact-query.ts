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

export function get_20Key() {
  return ['2.0'] as const
}

export function get20UsersUsernameQueryKey(params: Parameters<(typeof client)['2.0']['users']>[0]) {
  return ['2.0', '/2.0/users/{username}', params] as const
}

export function get20UsersUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['users']>[0],
  options?: Parameters<ReturnType<(typeof client)['2.0']['users']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20UsersUsernameQueryKey>
  >({
    queryKey: get20UsersUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2.0']
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20UsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['users']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20UsersUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2.0']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...get20UsersUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspense20UsersUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['users']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20UsersUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2.0']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...get20UsersUsernameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function get20RepositoriesUsernameQueryKey(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
) {
  return ['2.0', '/2.0/repositories/{username}', params] as const
}

export function get20RepositoriesUsernameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  options?: Parameters<ReturnType<(typeof client)['2.0']['repositories']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20RepositoriesUsernameQueryKey>
  >({
    queryKey: get20RepositoriesUsernameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2.0']
        .repositories(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20RepositoriesUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20RepositoriesUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2.0']['repositories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20RepositoriesUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20RepositoriesUsername<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20RepositoriesUsernameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2.0']['repositories']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20RepositoriesUsernameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20RepositoriesUsernameSlugQueryKey(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
) {
  return ['2.0', '/2.0/repositories/{username}/{slug}', params, params2] as const
}

export function get20RepositoriesUsernameSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  options?: Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20RepositoriesUsernameSlugQueryKey>
  >({
    queryKey: get20RepositoriesUsernameSlugQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2.0']
        .repositories(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20RepositoriesUsernameSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20RepositoriesUsernameSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20RepositoriesUsernameSlugQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20RepositoriesUsernameSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20RepositoriesUsernameSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20RepositoriesUsernameSlugQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20RepositoriesUsernameSlugPullrequestsQueryKey(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2.0',
    '/2.0/repositories/{username}/{slug}/pullrequests',
    params,
    params2,
    keyArgs,
  ] as const
}

export function get20RepositoriesUsernameSlugPullrequestsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20RepositoriesUsernameSlugPullrequestsQueryKey>
  >({
    queryKey: get20RepositoriesUsernameSlugPullrequestsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2.0']
        .repositories(params)(params2)
        .pullrequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20RepositoriesUsernameSlugPullrequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20RepositoriesUsernameSlugPullrequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20RepositoriesUsernameSlugPullrequestsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspense20RepositoriesUsernameSlugPullrequests<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20RepositoriesUsernameSlugPullrequestsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20RepositoriesUsernameSlugPullrequestsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function get20RepositoriesUsernameSlugPullrequestsPidQueryKey(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
  >[0],
) {
  return [
    '2.0',
    '/2.0/repositories/{username}/{slug}/pullrequests/{pid}',
    params,
    params2,
    params3,
  ] as const
}

export function get20RepositoriesUsernameSlugPullrequestsPidQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof get20RepositoriesUsernameSlugPullrequestsPidQueryKey>
  >({
    queryKey: get20RepositoriesUsernameSlugPullrequestsPidQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['2.0']
        .repositories(params)(params2)
        .pullrequests(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function use20RepositoriesUsernameSlugPullrequestsPid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20RepositoriesUsernameSlugPullrequestsPidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...get20RepositoriesUsernameSlugPullrequestsPidQueryOptions<TData, TError>(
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

export function useSuspense20RepositoriesUsernameSlugPullrequestsPid<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof get20RepositoriesUsernameSlugPullrequestsPidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...get20RepositoriesUsernameSlugPullrequestsPidQueryOptions<TData, TError>(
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

export function getPost20RepositoriesUsernameSlugPullrequestsPidMergeMutationKey() {
  return ['2.0', '/2.0/repositories/{username}/{slug}/pullrequests/{pid}/merge', 'POST'] as const
}

export function getPost20RepositoriesUsernameSlugPullrequestsPidMergeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['merge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
          >['merge']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['merge']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['merge']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPost20RepositoriesUsernameSlugPullrequestsPidMergeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['2.0']
        .repositories(params)(params2)
        .pullrequests(params3)
        .merge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePost20RepositoriesUsernameSlugPullrequestsPidMerge<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
        >['merge']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
              >['merge']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
            >['merge']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
            >['merge']['post']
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
  const mutationDefaults = getPost20RepositoriesUsernameSlugPullrequestsPidMergeMutationOptions<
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
