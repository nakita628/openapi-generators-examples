import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function get_20Key() {
  return ['2.0'] as const
}

export function get20UsersUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['users']>[0]>,
) {
  return ['2.0', '/2.0/users/{username}', toValue(params)] as const
}

export function get20UsersUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['users']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2.0']['users']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20UsersUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2.0']
        .users(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['users']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20UsersUsernameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['2.0']['users']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => get20UsersUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2.0']
          .users(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20RepositoriesUsernameQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
) {
  return ['2.0', '/2.0/repositories/{username}', toValue(params)] as const
}

export function get20RepositoriesUsernameQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['2.0']['repositories']>['get']>[0],
) {
  return {
    queryKey: computed(() => get20RepositoriesUsernameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2.0']
        .repositories(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof get20RepositoriesUsernameQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get20RepositoriesUsernameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2.0']
          .repositories(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20RepositoriesUsernameSlugQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
) {
  return ['2.0', '/2.0/repositories/{username}/{slug}', toValue(params), toValue(params2)] as const
}

export function get20RepositoriesUsernameSlugQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>[0],
) {
  return {
    queryKey: computed(() => get20RepositoriesUsernameSlugQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2.0']
        .repositories(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20RepositoriesUsernameSlugQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => get20RepositoriesUsernameSlugQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2.0']
          .repositories(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20RepositoriesUsernameSlugPullrequestsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '2.0',
    '/2.0/repositories/{username}/{slug}/pullrequests',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function get20RepositoriesUsernameSlugPullrequestsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20RepositoriesUsernameSlugPullrequestsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2.0']
        .repositories(toValue(params))(toValue(params2))
        .pullrequests.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2.0']['repositories']>
                >['pullrequests']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<(typeof client)['2.0']['repositories']>
                >['pullrequests']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof get20RepositoriesUsernameSlugPullrequestsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get20RepositoriesUsernameSlugPullrequestsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2.0']
          .repositories(toValue(params))(toValue(params2))
          .pullrequests.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function get20RepositoriesUsernameSlugPullrequestsPidQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']>[0]
  >,
) {
  return [
    '2.0',
    '/2.0/repositories/{username}/{slug}/pullrequests/{pid}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function get20RepositoriesUsernameSlugPullrequestsPidQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']>[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      get20RepositoriesUsernameSlugPullrequestsPidQueryKey(params, params2, params3),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['2.0']
        .repositories(toValue(params))(toValue(params2))
        .pullrequests(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof get20RepositoriesUsernameSlugPullrequestsPidQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        get20RepositoriesUsernameSlugPullrequestsPidQueryKey(params, params2, params3),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['2.0']
          .repositories(toValue(params))(toValue(params2))
          .pullrequests(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']>[0]
  >,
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
        .repositories(toValue(params))(toValue(params2))
        .pullrequests(toValue(params3))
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['2.0']['repositories']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
