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

export function getDisableUserKey() {
  return ['disable-user'] as const
}

export function getEnableUserKey() {
  return ['enable-user'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getRegisterKey() {
  return ['register'] as const
}

export function getServerSummariesKey() {
  return ['server-summaries'] as const
}

export function getServersKey() {
  return ['servers'] as const
}

export function getUsernameAvailableKey() {
  return ['username-available'] as const
}

export function getPostDisableUserMutationKey() {
  return ['disable-user', '/disable-user', 'POST'] as const
}

export function getPostDisableUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['disable-user']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['disable-user']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['disable-user']['post']>[0]
      options?: Parameters<(typeof client)['disable-user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDisableUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['disable-user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDisableUser<
  TError = Exclude<Awaited<ReturnType<(typeof client)['disable-user']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['disable-user']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['disable-user']['post']>[0]
          options?: Parameters<(typeof client)['disable-user']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDisableUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEnableUserMutationKey() {
  return ['enable-user', '/enable-user', 'POST'] as const
}

export function getPostEnableUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['enable-user']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['enable-user']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['enable-user']['post']>[0]
      options?: Parameters<(typeof client)['enable-user']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEnableUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['enable-user'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEnableUser<
  TError = Exclude<Awaited<ReturnType<(typeof client)['enable-user']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['enable-user']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['enable-user']['post']>[0]
          options?: Parameters<(typeof client)['enable-user']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEnableUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options?: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.login.post>[0]
          options?: Parameters<typeof client.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRegisterMutationKey() {
  return ['register', '/register', 'POST'] as const
}

export function getPostRegisterMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.register.post>[0]
      options?: Parameters<typeof client.register.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegisterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.register.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegister<
  TError = Exclude<Awaited<ReturnType<typeof client.register.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.register.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.register.post>[0]
          options?: Parameters<typeof client.register.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRegisterMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getServerSummariesQueryKey() {
  return ['server-summaries', '/server-summaries'] as const
}

export function getServerSummariesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['server-summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['server-summaries']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['server-summaries']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['server-summaries']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getServerSummariesQueryKey>
  >({
    queryKey: getServerSummariesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['server-summaries'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServerSummaries<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['server-summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['server-summaries']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['server-summaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServerSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['server-summaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServerSummariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServerSummaries<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['server-summaries']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['server-summaries']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['server-summaries']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getServerSummariesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['server-summaries']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServerSummariesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getServersQueryKey() {
  return ['servers', '/servers'] as const
}

export function getServersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.get>>['error'], null>,
>(options?: Parameters<typeof client.servers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getServersQueryKey>
  >({
    queryKey: getServersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.servers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useServers<
  TData = Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getServersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseServers<
  TData = Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.servers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.servers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getServersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.servers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getServersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostUsernameAvailableMutationKey() {
  return ['username-available', '/username-available', 'POST'] as const
}

export function getPostUsernameAvailableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['username-available']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['username-available']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['username-available']['post']>[0]
      options?: Parameters<(typeof client)['username-available']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUsernameAvailableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['username-available'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUsernameAvailable<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['username-available']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['username-available']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['username-available']['post']>[0]
          options?: Parameters<(typeof client)['username-available']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUsernameAvailableMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
