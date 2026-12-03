import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function get_20Key() {
  return ['2.0'] as const
}

export function getGet20UsersUsernameKey(params: Parameters<(typeof client)['2.0']['users']>[0]) {
  return ['2.0', '/2.0/users/{username}', params] as const
}

export function useGet20UsersUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2.0']['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20UsersUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0'].users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20UsersUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2.0']['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20UsersUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2.0']['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0'].users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20RepositoriesUsernameKey(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
) {
  return ['2.0', '/2.0/repositories/{username}', params] as const
}

export function useGet20RepositoriesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2.0']['repositories']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20RepositoriesUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0'].repositories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20RepositoriesUsername<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client)['2.0']['repositories']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20RepositoriesUsernameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0'].repositories(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20RepositoriesUsernameSlugKey(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
) {
  return ['2.0', '/2.0/repositories/{username}/{slug}', params, params2] as const
}

export function useGet20RepositoriesUsernameSlug<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20RepositoriesUsernameSlugKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0'].repositories(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20RepositoriesUsernameSlug<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20RepositoriesUsernameSlugKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0'].repositories(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20RepositoriesUsernameSlugPullrequestsKey(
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

export function useGet20RepositoriesUsernameSlugPullrequests<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20RepositoriesUsernameSlugPullrequestsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0']
          .repositories(params)(params2)
          .pullrequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20RepositoriesUsernameSlugPullrequests<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20RepositoriesUsernameSlugPullrequestsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0']
          .repositories(params)(params2)
          .pullrequests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGet20RepositoriesUsernameSlugPullrequestsPidKey(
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

export function useGet20RepositoriesUsernameSlugPullrequestsPid<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20RepositoriesUsernameSlugPullrequestsPidKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0']
          .repositories(params)(params2)
          .pullrequests(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGet20RepositoriesUsernameSlugPullrequestsPid<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGet20RepositoriesUsernameSlugPullrequestsPidKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['2.0']
          .repositories(params)(params2)
          .pullrequests(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPost20RepositoriesUsernameSlugPullrequestsPidMergeKey() {
  return ['2.0', '/2.0/repositories/{username}/{slug}/pullrequests/{pid}/merge', 'POST'] as const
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
>(
  params: Parameters<(typeof client)['2.0']['repositories']>[0],
  params2: Parameters<ReturnType<(typeof client)['2.0']['repositories']>>[0],
  params3: Parameters<
    ReturnType<ReturnType<(typeof client)['2.0']['repositories']>>['pullrequests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPost20RepositoriesUsernameSlugPullrequestsPidMergeKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client['2.0']
          .repositories(params)(params2)
          .pullrequests(params3)
          .merge.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
