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

export function getV4Key() {
  return ['v4'] as const
}

export function getPostV4AuthLoginMutationKey() {
  return ['v4', '/v4/auth/login', 'POST'] as const
}

export function getPostV4AuthLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.auth.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.auth.login.post>[0]
      options?: Parameters<typeof client.v4.auth.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4AuthLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.auth.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4AuthLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.auth.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.auth.login.post>[0]
          options?: Parameters<typeof client.v4.auth.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4AuthLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4AuthOpenidLoginQueryKey(
  options: Parameters<typeof client.v4.auth.openid.login.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/auth/openid/login', keyArgs] as const
}

export function getV4AuthOpenidLoginQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>['error'], null>,
>(options: Parameters<typeof client.v4.auth.openid.login.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4AuthOpenidLoginQueryKey>
  >({
    queryKey: getV4AuthOpenidLoginQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.auth.openid.login.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4AuthOpenidLogin<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4AuthOpenidLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.auth.openid.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4AuthOpenidLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4AuthOpenidLogin<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.auth.openid.login.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4AuthOpenidLoginQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.auth.openid.login.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4AuthOpenidLoginQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4AuthOpenidLoginMutationKey() {
  return ['v4', '/v4/auth/openid/login', 'POST'] as const
}

export function getPostV4AuthOpenidLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.openid.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.auth.openid.login.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v4.auth.openid.login.post>[0]
      options: Parameters<typeof client.v4.auth.openid.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4AuthOpenidLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.auth.openid.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4AuthOpenidLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.openid.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.auth.openid.login.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v4.auth.openid.login.post>[0]
          options: Parameters<typeof client.v4.auth.openid.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4AuthOpenidLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4AuthPingQueryKey() {
  return ['v4', '/v4/auth/ping'] as const
}

export function getV4AuthPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.auth.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4AuthPingQueryKey>
  >({
    queryKey: getV4AuthPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.auth.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4AuthPing<
  TData = Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4AuthPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.auth.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4AuthPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4AuthPing<
  TData = Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.auth.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4AuthPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.auth.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4AuthPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4AuthRecoverUsernameMutationKey() {
  return ['v4', '/v4/auth/recover_username', 'POST'] as const
}

export function getPostV4AuthRecoverUsernameMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.recover_username.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.auth.recover_username.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.auth.recover_username.post>[0]
      options?: Parameters<typeof client.v4.auth.recover_username.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4AuthRecoverUsernameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.auth.recover_username.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4AuthRecoverUsername<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.recover_username.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.auth.recover_username.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.auth.recover_username.post>[0]
          options?: Parameters<typeof client.v4.auth.recover_username.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4AuthRecoverUsernameMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4AuthResetPasswordMutationKey() {
  return ['v4', '/v4/auth/reset_password', 'POST'] as const
}

export function getPostV4AuthResetPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.reset_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.auth.reset_password.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.auth.reset_password.post>[0]
      options?: Parameters<typeof client.v4.auth.reset_password.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4AuthResetPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.auth.reset_password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4AuthResetPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.auth.reset_password.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.auth.reset_password.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.auth.reset_password.post>[0]
          options?: Parameters<typeof client.v4.auth.reset_password.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4AuthResetPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4AuthResetPasswordTokenQueryKey(
  params: Parameters<typeof client.v4.auth.reset_password>[0],
) {
  return ['v4', '/v4/auth/reset_password/{token}', params] as const
}

export function getV4AuthResetPasswordTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.auth.reset_password>[0],
  options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4AuthResetPasswordTokenQueryKey>
  >({
    queryKey: getV4AuthResetPasswordTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.auth
        .reset_password(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4AuthResetPasswordToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.auth.reset_password>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4AuthResetPasswordTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4AuthResetPasswordTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4AuthResetPasswordToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.auth.reset_password>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4AuthResetPasswordTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4AuthResetPasswordTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4AuthResetPasswordTokenMutationKey() {
  return ['v4', '/v4/auth/reset_password/{token}', 'PUT'] as const
}

export function getPutV4AuthResetPasswordTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.auth.reset_password>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4AuthResetPasswordTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.auth.reset_password(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4AuthResetPasswordToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.auth.reset_password>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.auth.reset_password>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.auth.reset_password>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4AuthResetPasswordTokenMutationOptions<TError, TOnMutateResult>(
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

export function getV4ConfigInfoDefaultsQueryKey() {
  return ['v4', '/v4/config/info/defaults'] as const
}

export function getV4ConfigInfoDefaultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.config.info.defaults.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoDefaultsQueryKey>
  >({
    queryKey: getV4ConfigInfoDefaultsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoDefaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.defaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ConfigInfoDefaultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.defaults.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoDefaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.defaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ConfigInfoDefaultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4ConfigInfoGeneralQueryKey() {
  return ['v4', '/v4/config/info/general'] as const
}

export function getV4ConfigInfoGeneralQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.general.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.general.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.config.info.general.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.config.info.general.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoGeneralQueryKey>
  >({
    queryKey: getV4ConfigInfoGeneralQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.general.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoGeneral<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.general.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.general.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.general.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoGeneralQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.general.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ConfigInfoGeneralQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoGeneral<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.general.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.general.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.general.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoGeneralQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.general.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ConfigInfoGeneralQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4ConfigInfoInfrastructureQueryKey() {
  return ['v4', '/v4/config/info/infrastructure'] as const
}

export function getV4ConfigInfoInfrastructureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.config.info.infrastructure.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoInfrastructureQueryKey>
  >({
    queryKey: getV4ConfigInfoInfrastructureQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.infrastructure.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoInfrastructure<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoInfrastructureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.infrastructure.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ConfigInfoInfrastructureQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoInfrastructure<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.infrastructure.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoInfrastructureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.infrastructure.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ConfigInfoInfrastructureQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4ConfigInfoNotificationsChannelsQueryKey() {
  return ['v4', '/v4/config/info/notifications/channels'] as const
}

export function getV4ConfigInfoNotificationsChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.config.info.notifications.channels.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoNotificationsChannelsQueryKey>
  >({
    queryKey: getV4ConfigInfoNotificationsChannelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.notifications.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoNotificationsChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoNotificationsChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.notifications.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ConfigInfoNotificationsChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoNotificationsChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.notifications.channels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoNotificationsChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.notifications.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ConfigInfoNotificationsChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ConfigInfoPoliciesAlgorithmsQueryKey() {
  return ['v4', '/v4/config/info/policies/algorithms'] as const
}

export function getV4ConfigInfoPoliciesAlgorithmsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.config.info.policies.algorithms.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoPoliciesAlgorithmsQueryKey>
  >({
    queryKey: getV4ConfigInfoPoliciesAlgorithmsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.policies.algorithms.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoPoliciesAlgorithms<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoPoliciesAlgorithmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.policies.algorithms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ConfigInfoPoliciesAlgorithmsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoPoliciesAlgorithms<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.policies.algorithms.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoPoliciesAlgorithmsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.policies.algorithms.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ConfigInfoPoliciesAlgorithmsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ConfigInfoPoliciesClassificationsQueryKey() {
  return ['v4', '/v4/config/info/policies/classifications'] as const
}

export function getV4ConfigInfoPoliciesClassificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.config.info.policies.classifications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoPoliciesClassificationsQueryKey>
  >({
    queryKey: getV4ConfigInfoPoliciesClassificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.policies.classifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoPoliciesClassifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoPoliciesClassificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.policies.classifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ConfigInfoPoliciesClassificationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoPoliciesClassifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.policies.classifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoPoliciesClassificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.policies.classifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ConfigInfoPoliciesClassificationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ConfigInfoPoliciesGuestUsersQueryKey() {
  return ['v4', '/v4/config/info/policies/guest_users'] as const
}

export function getV4ConfigInfoPoliciesGuestUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.config.info.policies.guest_users.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoPoliciesGuestUsersQueryKey>
  >({
    queryKey: getV4ConfigInfoPoliciesGuestUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.policies.guest_users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoPoliciesGuestUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoPoliciesGuestUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.policies.guest_users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ConfigInfoPoliciesGuestUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoPoliciesGuestUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.policies.guest_users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoPoliciesGuestUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.policies.guest_users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ConfigInfoPoliciesGuestUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ConfigInfoPoliciesPasswordsQueryKey() {
  return ['v4', '/v4/config/info/policies/passwords'] as const
}

export function getV4ConfigInfoPoliciesPasswordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.config.info.policies.passwords.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoPoliciesPasswordsQueryKey>
  >({
    queryKey: getV4ConfigInfoPoliciesPasswordsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.policies.passwords.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoPoliciesPasswords<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoPoliciesPasswordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.policies.passwords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ConfigInfoPoliciesPasswordsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoPoliciesPasswords<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.policies.passwords.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoPoliciesPasswordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.policies.passwords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ConfigInfoPoliciesPasswordsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ConfigInfoProductPackagesQueryKey() {
  return ['v4', '/v4/config/info/product_packages'] as const
}

export function getV4ConfigInfoProductPackagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.config.info.product_packages.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoProductPackagesQueryKey>
  >({
    queryKey: getV4ConfigInfoProductPackagesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.product_packages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoProductPackages<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoProductPackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.product_packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ConfigInfoProductPackagesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoProductPackages<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.product_packages.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoProductPackagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.product_packages.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ConfigInfoProductPackagesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ConfigInfoProductPackagesCurrentQueryKey() {
  return ['v4', '/v4/config/info/product_packages/current'] as const
}

export function getV4ConfigInfoProductPackagesCurrentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.config.info.product_packages.current.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoProductPackagesCurrentQueryKey>
  >({
    queryKey: getV4ConfigInfoProductPackagesCurrentQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.product_packages.current.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoProductPackagesCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoProductPackagesCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.product_packages.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ConfigInfoProductPackagesCurrentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoProductPackagesCurrent<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.product_packages.current.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoProductPackagesCurrentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.product_packages.current.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ConfigInfoProductPackagesCurrentQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ConfigInfoS3TagsQueryKey() {
  return ['v4', '/v4/config/info/s3_tags'] as const
}

export function getV4ConfigInfoS3TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.config.info.s3_tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigInfoS3TagsQueryKey>
  >({
    queryKey: getV4ConfigInfoS3TagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.info.s3_tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigInfoS3Tags<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoS3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.s3_tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ConfigInfoS3TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ConfigInfoS3Tags<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.config.info.s3_tags.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigInfoS3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.info.s3_tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ConfigInfoS3TagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4ConfigSettingsQueryKey() {
  return ['v4', '/v4/config/settings'] as const
}

export function getV4ConfigSettingsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.config.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.config.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4ConfigSettingsQueryKey>
  >({
    queryKey: getV4ConfigSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.config.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ConfigSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.config.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ConfigSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ConfigSettings<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.config.settings.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.config.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4ConfigSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.config.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ConfigSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4ConfigSettingsMutationKey() {
  return ['v4', '/v4/config/settings', 'PUT'] as const
}

export function getPutV4ConfigSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.config.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.config.settings.put>[0]
      options?: Parameters<typeof client.v4.config.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4ConfigSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.config.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4ConfigSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.config.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.config.settings.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.config.settings.put>[0]
          options?: Parameters<typeof client.v4.config.settings.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4ConfigSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4DownloadsAvatarUserIdUuidQueryKey(
  params: Parameters<typeof client.v4.downloads.avatar>[0],
  params2: Parameters<ReturnType<typeof client.v4.downloads.avatar>>[0],
) {
  return ['v4', '/v4/downloads/avatar/{user_id}/{uuid}', params, params2] as const
}

export function getV4DownloadsAvatarUserIdUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.avatar>[0],
  params2: Parameters<ReturnType<typeof client.v4.downloads.avatar>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4DownloadsAvatarUserIdUuidQueryKey>
  >({
    queryKey: getV4DownloadsAvatarUserIdUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.downloads
        .avatar(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4DownloadsAvatarUserIdUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.avatar>[0],
  params2: Parameters<ReturnType<typeof client.v4.downloads.avatar>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4DownloadsAvatarUserIdUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4DownloadsAvatarUserIdUuidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4DownloadsAvatarUserIdUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.avatar>[0],
  params2: Parameters<ReturnType<typeof client.v4.downloads.avatar>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4DownloadsAvatarUserIdUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.downloads.avatar>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4DownloadsAvatarUserIdUuidQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4DownloadsZipTokenQueryKey(
  params: Parameters<typeof client.v4.downloads.zip>[0],
) {
  return ['v4', '/v4/downloads/zip/{token}', params] as const
}

export function getV4DownloadsZipTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.zip>[0],
  options?: Parameters<ReturnType<typeof client.v4.downloads.zip>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4DownloadsZipTokenQueryKey>
  >({
    queryKey: getV4DownloadsZipTokenQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.downloads
        .zip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4DownloadsZipToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.zip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4DownloadsZipTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.downloads.zip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4DownloadsZipTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4DownloadsZipToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads.zip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.downloads.zip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4DownloadsZipTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.downloads.zip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4DownloadsZipTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4DownloadsTokenQueryKey(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.downloads>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/downloads/{token}', params, keyArgs] as const
}

export function getV4DownloadsTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.downloads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4DownloadsTokenQueryKey>
  >({
    queryKey: getV4DownloadsTokenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .downloads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4DownloadsToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4DownloadsTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.downloads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4DownloadsTokenQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4DownloadsToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4DownloadsTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.downloads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4DownloadsTokenQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getHeadV4DownloadsTokenQueryKey(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.downloads>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/downloads/{token}', params, keyArgs] as const
}

export function getHeadV4DownloadsTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.downloads>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadV4DownloadsTokenQueryKey>
  >({
    queryKey: getHeadV4DownloadsTokenQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .downloads(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadV4DownloadsToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV4DownloadsTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.downloads>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadV4DownloadsTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadV4DownloadsToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.downloads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.downloads>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV4DownloadsTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.downloads>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadV4DownloadsTokenQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4EventlogAuditsNodeInfoQueryKey(
  options?: Parameters<typeof client.v4.eventlog.audits.node_info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/eventlog/audits/node_info', keyArgs] as const
}

export function getV4EventlogAuditsNodeInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.eventlog.audits.node_info.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4EventlogAuditsNodeInfoQueryKey>
  >({
    queryKey: getV4EventlogAuditsNodeInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.eventlog.audits.node_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4EventlogAuditsNodeInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4EventlogAuditsNodeInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.eventlog.audits.node_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4EventlogAuditsNodeInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4EventlogAuditsNodeInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.eventlog.audits.node_info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4EventlogAuditsNodeInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.eventlog.audits.node_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4EventlogAuditsNodeInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4EventlogAuditsNodesQueryKey(
  options?: Parameters<typeof client.v4.eventlog.audits.nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/eventlog/audits/nodes', keyArgs] as const
}

export function getV4EventlogAuditsNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.eventlog.audits.nodes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4EventlogAuditsNodesQueryKey>
  >({
    queryKey: getV4EventlogAuditsNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.eventlog.audits.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4EventlogAuditsNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4EventlogAuditsNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.eventlog.audits.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4EventlogAuditsNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4EventlogAuditsNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.eventlog.audits.nodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4EventlogAuditsNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.eventlog.audits.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4EventlogAuditsNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4EventlogEventsQueryKey(
  options?: Parameters<typeof client.v4.eventlog.events.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/eventlog/events', keyArgs] as const
}

export function getV4EventlogEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.eventlog.events.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4EventlogEventsQueryKey>
  >({
    queryKey: getV4EventlogEventsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.eventlog.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4EventlogEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4EventlogEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.eventlog.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4EventlogEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4EventlogEvents<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.events.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.eventlog.events.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4EventlogEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.eventlog.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4EventlogEventsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4EventlogOperationsQueryKey(
  options?: Parameters<typeof client.v4.eventlog.operations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/eventlog/operations', keyArgs] as const
}

export function getV4EventlogOperationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.eventlog.operations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4EventlogOperationsQueryKey>
  >({
    queryKey: getV4EventlogOperationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.eventlog.operations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4EventlogOperations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4EventlogOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.eventlog.operations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4EventlogOperationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4EventlogOperations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.eventlog.operations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4EventlogOperationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.eventlog.operations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4EventlogOperationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4GroupsQueryKey(options?: Parameters<typeof client.v4.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/groups', keyArgs] as const
}

export function getV4GroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4GroupsQueryKey>
  >({
    queryKey: getV4GroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Groups<
  TData = Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4GroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Groups<
  TData = Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4GroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4GroupsMutationKey() {
  return ['v4', '/v4/groups', 'POST'] as const
}

export function getPostV4GroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.groups.post>[0]
      options?: Parameters<typeof client.v4.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4GroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.groups.post>[0]
          options?: Parameters<typeof client.v4.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4GroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4GroupsGroupIdQueryKey(params: Parameters<typeof client.v4.groups>[0]) {
  return ['v4', '/v4/groups/{group_id}', params] as const
}

export function getV4GroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: Parameters<ReturnType<typeof client.v4.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4GroupsGroupIdQueryKey>
  >({
    queryKey: getV4GroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4GroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4GroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4GroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4GroupsGroupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4GroupsGroupIdMutationKey() {
  return ['v4', '/v4/groups/{group_id}', 'PUT'] as const
}

export function getPutV4GroupsGroupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4GroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4GroupsGroupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.groups>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.groups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.groups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4GroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4GroupsGroupIdMutationKey() {
  return ['v4', '/v4/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteV4GroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4GroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4GroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4GroupsGroupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4GroupsGroupIdLastAdminRoomsQueryKey(
  params: Parameters<typeof client.v4.groups>[0],
) {
  return ['v4', '/v4/groups/{group_id}/last_admin_rooms', params] as const
}

export function getV4GroupsGroupIdLastAdminRoomsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: Parameters<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4GroupsGroupIdLastAdminRoomsQueryKey>
  >({
    queryKey: getV4GroupsGroupIdLastAdminRoomsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .groups(params)
        .last_admin_rooms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4GroupsGroupIdLastAdminRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdLastAdminRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4GroupsGroupIdLastAdminRoomsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4GroupsGroupIdLastAdminRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdLastAdminRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['last_admin_rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4GroupsGroupIdLastAdminRoomsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4GroupsGroupIdRolesQueryKey(params: Parameters<typeof client.v4.groups>[0]) {
  return ['v4', '/v4/groups/{group_id}/roles', params] as const
}

export function getV4GroupsGroupIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: Parameters<ReturnType<typeof client.v4.groups>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4GroupsGroupIdRolesQueryKey>
  >({
    queryKey: getV4GroupsGroupIdRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .groups(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4GroupsGroupIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4GroupsGroupIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4GroupsGroupIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4GroupsGroupIdRolesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4GroupsGroupIdRoomsQueryKey(
  params: Parameters<typeof client.v4.groups>[0],
  options?: Parameters<ReturnType<typeof client.v4.groups>['rooms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/groups/{group_id}/rooms', params, keyArgs] as const
}

export function getV4GroupsGroupIdRoomsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: Parameters<ReturnType<typeof client.v4.groups>['rooms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4GroupsGroupIdRoomsQueryKey>
  >({
    queryKey: getV4GroupsGroupIdRoomsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .groups(params)
        .rooms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4GroupsGroupIdRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4GroupsGroupIdRoomsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4GroupsGroupIdRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4GroupsGroupIdRoomsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4GroupsGroupIdUsersQueryKey(
  params: Parameters<typeof client.v4.groups>[0],
  options?: Parameters<ReturnType<typeof client.v4.groups>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/groups/{group_id}/users', params, keyArgs] as const
}

export function getV4GroupsGroupIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: Parameters<ReturnType<typeof client.v4.groups>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4GroupsGroupIdUsersQueryKey>
  >({
    queryKey: getV4GroupsGroupIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .groups(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4GroupsGroupIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4GroupsGroupIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4GroupsGroupIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4GroupsGroupIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.groups>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4GroupsGroupIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4GroupsGroupIdUsersMutationKey() {
  return ['v4', '/v4/groups/{group_id}/users', 'POST'] as const
}

export function getPostV4GroupsGroupIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4GroupsGroupIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.groups(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4GroupsGroupIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.groups>['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4GroupsGroupIdUsersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4GroupsGroupIdUsersMutationKey() {
  return ['v4', '/v4/groups/{group_id}/users', 'DELETE'] as const
}

export function getDeleteV4GroupsGroupIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4GroupsGroupIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.groups(params).users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4GroupsGroupIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.groups>['users']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.groups>['users']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4GroupsGroupIdUsersMutationOptions<TError, TOnMutateResult>(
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

export function getV4InternalTenantSubscriptionPlanQueryKey() {
  return ['v4', '/v4/internal/tenant/subscription_plan'] as const
}

export function getV4InternalTenantSubscriptionPlanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v4.internal.tenant.subscription_plan.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4InternalTenantSubscriptionPlanQueryKey>
  >({
    queryKey: getV4InternalTenantSubscriptionPlanQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.internal.tenant.subscription_plan.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4InternalTenantSubscriptionPlan<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4InternalTenantSubscriptionPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.internal.tenant.subscription_plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV4InternalTenantSubscriptionPlanQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4InternalTenantSubscriptionPlan<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4InternalTenantSubscriptionPlanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.internal.tenant.subscription_plan.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV4InternalTenantSubscriptionPlanQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4InternalTenantSubscriptionPlanMutationKey() {
  return ['v4', '/v4/internal/tenant/subscription_plan', 'PUT'] as const
}

export function getPutV4InternalTenantSubscriptionPlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[0]
      options: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4InternalTenantSubscriptionPlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.internal.tenant.subscription_plan.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4InternalTenantSubscriptionPlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.internal.tenant.subscription_plan.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[0]
          options: Parameters<typeof client.v4.internal.tenant.subscription_plan.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4InternalTenantSubscriptionPlanMutationOptions<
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

export function getV4NodesQueryKey(options?: Parameters<typeof client.v4.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes', keyArgs] as const
}

export function getV4NodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesQueryKey>
  >({
    queryKey: getV4NodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Nodes<
  TData = Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4NodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Nodes<
  TData = Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4NodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV4NodesMutationKey() {
  return ['v4', '/v4/nodes', 'DELETE'] as const
}

export function getDeleteV4NodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.delete>[0]
      options?: Parameters<typeof client.v4.nodes.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4Nodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.delete>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.delete>[0]
          options?: Parameters<typeof client.v4.nodes.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV4NodesCommentsCommentIdMutationKey() {
  return ['v4', '/v4/nodes/comments/{comment_id}', 'PUT'] as const
}

export function getPutV4NodesCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.comments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesCommentsCommentIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4NodesCommentsCommentIdMutationKey() {
  return ['v4', '/v4/nodes/comments/{comment_id}', 'DELETE'] as const
}

export function getDeleteV4NodesCommentsCommentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.comments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesCommentsCommentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.comments(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NodesCommentsCommentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.comments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.comments>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.comments>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesCommentsCommentIdMutationOptions<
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

export function getDeleteV4NodesDeletedNodesMutationKey() {
  return ['v4', '/v4/nodes/deleted_nodes', 'DELETE'] as const
}

export function getDeleteV4NodesDeletedNodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[0]
      options?: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesDeletedNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.deleted_nodes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NodesDeletedNodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[0]
          options?: Parameters<typeof client.v4.nodes.deleted_nodes.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesDeletedNodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4NodesDeletedNodesActionsRestoreMutationKey() {
  return ['v4', '/v4/nodes/deleted_nodes/actions/restore', 'POST'] as const
}

export function getPostV4NodesDeletedNodesActionsRestoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.actions.restore.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.actions.restore.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[0]
      options?: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesDeletedNodesActionsRestoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.deleted_nodes.actions.restore.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesDeletedNodesActionsRestore<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.actions.restore.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.deleted_nodes.actions.restore.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[0]
          options?: Parameters<typeof client.v4.nodes.deleted_nodes.actions.restore.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesDeletedNodesActionsRestoreMutationOptions<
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

export function getV4NodesDeletedNodesDeletedNodeIdQueryKey(
  params: Parameters<typeof client.v4.nodes.deleted_nodes>[0],
) {
  return ['v4', '/v4/nodes/deleted_nodes/{deleted_node_id}', params] as const
}

export function getV4NodesDeletedNodesDeletedNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.deleted_nodes>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesDeletedNodesDeletedNodeIdQueryKey>
  >({
    queryKey: getV4NodesDeletedNodesDeletedNodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .deleted_nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesDeletedNodesDeletedNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.deleted_nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesDeletedNodesDeletedNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesDeletedNodesDeletedNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesDeletedNodesDeletedNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.deleted_nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesDeletedNodesDeletedNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.deleted_nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesDeletedNodesDeletedNodeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4NodesFavoritesMutationKey() {
  return ['v4', '/v4/nodes/favorites', 'PUT'] as const
}

export function getPutV4NodesFavoritesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.favorites.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.favorites.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.favorites.put>[0]
      options?: Parameters<typeof client.v4.nodes.favorites.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesFavoritesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.favorites.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesFavorites<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.favorites.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.favorites.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.favorites.put>[0]
          options?: Parameters<typeof client.v4.nodes.favorites.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesFavoritesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV4NodesFilesMutationKey() {
  return ['v4', '/v4/nodes/files', 'PUT'] as const
}

export function getPutV4NodesFilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.files.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.files.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.files.put>[0]
      options?: Parameters<typeof client.v4.nodes.files.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesFilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesFiles<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.files.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.files.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.files.put>[0]
          options?: Parameters<typeof client.v4.nodes.files.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesFilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4NodesFilesKeysMutationKey() {
  return ['v4', '/v4/nodes/files/keys', 'POST'] as const
}

export function getPostV4NodesFilesKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.files.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.files.keys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.files.keys.post>[0]
      options?: Parameters<typeof client.v4.nodes.files.keys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesFilesKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files.keys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesFilesKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.files.keys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.files.keys.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.files.keys.post>[0]
          options?: Parameters<typeof client.v4.nodes.files.keys.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesFilesKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4NodesFilesUploadsMutationKey() {
  return ['v4', '/v4/nodes/files/uploads', 'POST'] as const
}

export function getPostV4NodesFilesUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.files.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.nodes.files.uploads.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.files.uploads.post>[0]
      options?: Parameters<typeof client.v4.nodes.files.uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesFilesUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files.uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesFilesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.files.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.files.uploads.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.files.uploads.post>[0]
          options?: Parameters<typeof client.v4.nodes.files.uploads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesFilesUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4NodesFilesUploadsUploadIdQueryKey(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
) {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}', params] as const
}

export function getV4NodesFilesUploadsUploadIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesFilesUploadsUploadIdQueryKey>
  >({
    queryKey: getV4NodesFilesUploadsUploadIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes.files
        .uploads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesFilesUploadsUploadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesUploadsUploadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesFilesUploadsUploadIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesFilesUploadsUploadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesUploadsUploadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesFilesUploadsUploadIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4NodesFilesUploadsUploadIdMutationKey() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}', 'PUT'] as const
}

export function getPutV4NodesFilesUploadsUploadIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.files.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesFilesUploadsUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files.uploads(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesFilesUploadsUploadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesFilesUploadsUploadIdMutationOptions<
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

export function getPostV4NodesFilesUploadsUploadIdMutationKey() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}', 'POST'] as const
}

export function getPostV4NodesFilesUploadsUploadIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.files.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesFilesUploadsUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files.uploads(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesFilesUploadsUploadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesFilesUploadsUploadIdMutationOptions<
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

export function getDeleteV4NodesFilesUploadsUploadIdMutationKey() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}', 'DELETE'] as const
}

export function getDeleteV4NodesFilesUploadsUploadIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.files.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesFilesUploadsUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files.uploads(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NodesFilesUploadsUploadId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesFilesUploadsUploadIdMutationOptions<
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

export function getPutV4NodesFilesUploadsUploadIdS3MutationKey() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}/s3', 'PUT'] as const
}

export function getPutV4NodesFilesUploadsUploadIdS3MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.files.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesFilesUploadsUploadIdS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files.uploads(params).s3.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesFilesUploadsUploadIdS3<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesFilesUploadsUploadIdS3MutationOptions<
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

export function getPostV4NodesFilesUploadsUploadIdS3UrlsMutationKey() {
  return ['v4', '/v4/nodes/files/uploads/{upload_id}/s3_urls', 'POST'] as const
}

export function getPostV4NodesFilesUploadsUploadIdS3UrlsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.files.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesFilesUploadsUploadIdS3UrlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files
        .uploads(params)
        .s3_urls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesFilesUploadsUploadIdS3Urls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.files.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v4.nodes.files.uploads>['s3_urls']['post']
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
  const mutationDefaults = getPostV4NodesFilesUploadsUploadIdS3UrlsMutationOptions<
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

export function getV4NodesFilesVersionsReferenceIdQueryKey(
  params: Parameters<typeof client.v4.nodes.files.versions>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files.versions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/files/versions/{reference_id}', params, keyArgs] as const
}

export function getV4NodesFilesVersionsReferenceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.versions>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files.versions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesFilesVersionsReferenceIdQueryKey>
  >({
    queryKey: getV4NodesFilesVersionsReferenceIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes.files
        .versions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesFilesVersionsReferenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.versions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesVersionsReferenceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files.versions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesFilesVersionsReferenceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesFilesVersionsReferenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files.versions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files.versions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesVersionsReferenceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files.versions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesFilesVersionsReferenceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4NodesFilesFileIdMutationKey() {
  return ['v4', '/v4/nodes/files/{file_id}', 'PUT'] as const
}

export function getPutV4NodesFilesFileIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesFilesFileIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesFilesFileId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.files>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesFilesFileIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4NodesFilesFileIdDataRoomFileKeyQueryKey(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/files/{file_id}/data_room_file_key', params, keyArgs] as const
}

export function getV4NodesFilesFileIdDataRoomFileKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesFilesFileIdDataRoomFileKeyQueryKey>
  >({
    queryKey: getV4NodesFilesFileIdDataRoomFileKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .files(params)
        .data_room_file_key.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesFilesFileIdDataRoomFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesFileIdDataRoomFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesFilesFileIdDataRoomFileKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesFilesFileIdDataRoomFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesFileIdDataRoomFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_room_file_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesFilesFileIdDataRoomFileKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4NodesFilesFileIdDataSpaceFileKeyQueryKey(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/files/{file_id}/data_space_file_key', params, keyArgs] as const
}

export function getV4NodesFilesFileIdDataSpaceFileKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesFilesFileIdDataSpaceFileKeyQueryKey>
  >({
    queryKey: getV4NodesFilesFileIdDataSpaceFileKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .files(params)
        .data_space_file_key.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesFilesFileIdDataSpaceFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesFileIdDataSpaceFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesFilesFileIdDataSpaceFileKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesFilesFileIdDataSpaceFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesFileIdDataSpaceFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['data_space_file_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesFilesFileIdDataSpaceFileKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4NodesFilesFileIdDownloadsMutationKey() {
  return ['v4', '/v4/nodes/files/{file_id}/downloads', 'POST'] as const
}

export function getPostV4NodesFilesFileIdDownloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.files>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesFilesFileIdDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.files(params).downloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesFilesFileIdDownloads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.files>['downloads']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesFilesFileIdDownloadsMutationOptions<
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

export function getV4NodesFilesFileIdUserFileKeyQueryKey(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/files/{file_id}/user_file_key', params, keyArgs] as const
}

export function getV4NodesFilesFileIdUserFileKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesFilesFileIdUserFileKeyQueryKey>
  >({
    queryKey: getV4NodesFilesFileIdUserFileKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .files(params)
        .user_file_key.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesFilesFileIdUserFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesFileIdUserFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesFilesFileIdUserFileKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesFilesFileIdUserFileKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.files>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesFilesFileIdUserFileKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.files>['user_file_key']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesFilesFileIdUserFileKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4NodesFoldersMutationKey() {
  return ['v4', '/v4/nodes/folders', 'POST'] as const
}

export function getPostV4NodesFoldersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.folders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.folders.post>[0]
      options?: Parameters<typeof client.v4.nodes.folders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesFoldersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.folders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesFolders<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.folders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.folders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.folders.post>[0]
          options?: Parameters<typeof client.v4.nodes.folders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesFoldersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV4NodesFoldersFolderIdMutationKey() {
  return ['v4', '/v4/nodes/folders/{folder_id}', 'PUT'] as const
}

export function getPutV4NodesFoldersFolderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.folders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.folders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.folders>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesFoldersFolderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.folders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesFoldersFolderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.folders>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.folders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.folders>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.folders>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesFoldersFolderIdMutationOptions<TError, TOnMutateResult>(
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

export function getV4NodesMissingFileKeysQueryKey(
  options?: Parameters<typeof client.v4.nodes.missingFileKeys.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/missingFileKeys', keyArgs] as const
}

export function getV4NodesMissingFileKeysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.nodes.missingFileKeys.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesMissingFileKeysQueryKey>
  >({
    queryKey: getV4NodesMissingFileKeysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes.missingFileKeys.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesMissingFileKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesMissingFileKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.nodes.missingFileKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4NodesMissingFileKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4NodesMissingFileKeys<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.missingFileKeys.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesMissingFileKeysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.nodes.missingFileKeys.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4NodesMissingFileKeysQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4NodesRoomsMutationKey() {
  return ['v4', '/v4/nodes/rooms', 'POST'] as const
}

export function getPostV4NodesRoomsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.rooms.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.rooms.post>[0]
      options?: Parameters<typeof client.v4.nodes.rooms.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesRoomsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesRooms<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.rooms.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.rooms.post>[0]
          options?: Parameters<typeof client.v4.nodes.rooms.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesRoomsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4NodesRoomsPendingQueryKey(
  options?: Parameters<typeof client.v4.nodes.rooms.pending.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/pending', keyArgs] as const
}

export function getV4NodesRoomsPendingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.nodes.rooms.pending.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesRoomsPendingQueryKey>
  >({
    queryKey: getV4NodesRoomsPendingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes.rooms.pending.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesRoomsPending<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.nodes.rooms.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4NodesRoomsPendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4NodesRoomsPending<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsPendingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.nodes.rooms.pending.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4NodesRoomsPendingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4NodesRoomsPendingMutationKey() {
  return ['v4', '/v4/nodes/rooms/pending', 'PUT'] as const
}

export function getPutV4NodesRoomsPendingMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.rooms.pending.put>[0]
      options?: Parameters<typeof client.v4.nodes.rooms.pending.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesRoomsPendingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms.pending.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesRoomsPending<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.rooms.pending.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.rooms.pending.put>[0]
          options?: Parameters<typeof client.v4.nodes.rooms.pending.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesRoomsPendingMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV4NodesRoomsRoomIdMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}', 'PUT'] as const
}

export function getPutV4NodesRoomsRoomIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesRoomsRoomIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesRoomsRoomId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesRoomsRoomIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutV4NodesRoomsRoomIdConfigMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/config', 'PUT'] as const
}

export function getPutV4NodesRoomsRoomIdConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesRoomsRoomIdConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).config.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesRoomsRoomIdConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['config']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesRoomsRoomIdConfigMutationOptions<TError, TOnMutateResult>(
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

export function getPutV4NodesRoomsRoomIdEncryptMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/encrypt', 'PUT'] as const
}

export function getPutV4NodesRoomsRoomIdEncryptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesRoomsRoomIdEncryptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).encrypt.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesRoomsRoomIdEncrypt<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['encrypt']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesRoomsRoomIdEncryptMutationOptions<TError, TOnMutateResult>(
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

export function getV4NodesRoomsRoomIdEventsQueryKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/events', params, keyArgs] as const
}

export function getV4NodesRoomsRoomIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesRoomsRoomIdEventsQueryKey>
  >({
    queryKey: getV4NodesRoomsRoomIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .rooms(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesRoomsRoomIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesRoomsRoomIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesRoomsRoomIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesRoomsRoomIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4NodesRoomsRoomIdGroupsQueryKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/groups', params, keyArgs] as const
}

export function getV4NodesRoomsRoomIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesRoomsRoomIdGroupsQueryKey>
  >({
    queryKey: getV4NodesRoomsRoomIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .rooms(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesRoomsRoomIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesRoomsRoomIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesRoomsRoomIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesRoomsRoomIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4NodesRoomsRoomIdGroupsMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/groups', 'PUT'] as const
}

export function getPutV4NodesRoomsRoomIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesRoomsRoomIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).groups.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesRoomsRoomIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesRoomsRoomIdGroupsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4NodesRoomsRoomIdGroupsMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/groups', 'DELETE'] as const
}

export function getDeleteV4NodesRoomsRoomIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesRoomsRoomIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).groups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NodesRoomsRoomIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['groups']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesRoomsRoomIdGroupsMutationOptions<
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

export function getPutV4NodesRoomsRoomIdGuestUsersMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/guest_users', 'PUT'] as const
}

export function getPutV4NodesRoomsRoomIdGuestUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesRoomsRoomIdGuestUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).guest_users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesRoomsRoomIdGuestUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['guest_users']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesRoomsRoomIdGuestUsersMutationOptions<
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

export function getV4NodesRoomsRoomIdKeypairQueryKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/keypair', params, keyArgs] as const
}

export function getV4NodesRoomsRoomIdKeypairQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesRoomsRoomIdKeypairQueryKey>
  >({
    queryKey: getV4NodesRoomsRoomIdKeypairQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .rooms(params)
        .keypair.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesRoomsRoomIdKeypair<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdKeypairQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesRoomsRoomIdKeypairQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesRoomsRoomIdKeypair<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdKeypairQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesRoomsRoomIdKeypairQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4NodesRoomsRoomIdKeypairMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/keypair', 'POST'] as const
}

export function getPostV4NodesRoomsRoomIdKeypairMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesRoomsRoomIdKeypairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).keypair.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesRoomsRoomIdKeypair<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesRoomsRoomIdKeypairMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4NodesRoomsRoomIdKeypairMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/keypair', 'DELETE'] as const
}

export function getDeleteV4NodesRoomsRoomIdKeypairMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesRoomsRoomIdKeypairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).keypair.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NodesRoomsRoomIdKeypair<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypair']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesRoomsRoomIdKeypairMutationOptions<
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

export function getV4NodesRoomsRoomIdKeypairsQueryKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
) {
  return ['v4', '/v4/nodes/rooms/{room_id}/keypairs', params] as const
}

export function getV4NodesRoomsRoomIdKeypairsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesRoomsRoomIdKeypairsQueryKey>
  >({
    queryKey: getV4NodesRoomsRoomIdKeypairsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .rooms(params)
        .keypairs.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesRoomsRoomIdKeypairs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdKeypairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesRoomsRoomIdKeypairsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesRoomsRoomIdKeypairs<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdKeypairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesRoomsRoomIdKeypairsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4NodesRoomsRoomIdKeypairsMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/keypairs', 'POST'] as const
}

export function getPostV4NodesRoomsRoomIdKeypairsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesRoomsRoomIdKeypairsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).keypairs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesRoomsRoomIdKeypairs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['keypairs']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesRoomsRoomIdKeypairsMutationOptions<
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

export function getV4NodesRoomsRoomIdPoliciesQueryKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
) {
  return ['v4', '/v4/nodes/rooms/{room_id}/policies', params] as const
}

export function getV4NodesRoomsRoomIdPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesRoomsRoomIdPoliciesQueryKey>
  >({
    queryKey: getV4NodesRoomsRoomIdPoliciesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .rooms(params)
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesRoomsRoomIdPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesRoomsRoomIdPoliciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesRoomsRoomIdPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesRoomsRoomIdPoliciesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4NodesRoomsRoomIdPoliciesMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/policies', 'PUT'] as const
}

export function getPutV4NodesRoomsRoomIdPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesRoomsRoomIdPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).policies.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesRoomsRoomIdPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['policies']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesRoomsRoomIdPoliciesMutationOptions<TError, TOnMutateResult>(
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

export function getV4NodesRoomsRoomIdS3TagsQueryKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
) {
  return ['v4', '/v4/nodes/rooms/{room_id}/s3_tags', params] as const
}

export function getV4NodesRoomsRoomIdS3TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesRoomsRoomIdS3TagsQueryKey>
  >({
    queryKey: getV4NodesRoomsRoomIdS3TagsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .rooms(params)
        .s3_tags.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesRoomsRoomIdS3Tags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdS3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesRoomsRoomIdS3TagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesRoomsRoomIdS3Tags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdS3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesRoomsRoomIdS3TagsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4NodesRoomsRoomIdS3TagsMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/s3_tags', 'POST'] as const
}

export function getPostV4NodesRoomsRoomIdS3TagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesRoomsRoomIdS3TagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).s3_tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesRoomsRoomIdS3Tags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['s3_tags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesRoomsRoomIdS3TagsMutationOptions<TError, TOnMutateResult>(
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

export function getV4NodesRoomsRoomIdUsersQueryKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/users', params, keyArgs] as const
}

export function getV4NodesRoomsRoomIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesRoomsRoomIdUsersQueryKey>
  >({
    queryKey: getV4NodesRoomsRoomIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .rooms(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesRoomsRoomIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesRoomsRoomIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesRoomsRoomIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesRoomsRoomIdUsersQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4NodesRoomsRoomIdUsersMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/users', 'PUT'] as const
}

export function getPutV4NodesRoomsRoomIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesRoomsRoomIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesRoomsRoomIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesRoomsRoomIdUsersMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4NodesRoomsRoomIdUsersMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/users', 'DELETE'] as const
}

export function getDeleteV4NodesRoomsRoomIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesRoomsRoomIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NodesRoomsRoomIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['users']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesRoomsRoomIdUsersMutationOptions<TError, TOnMutateResult>(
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

export function getV4NodesRoomsRoomIdWebhooksQueryKey(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/rooms/{room_id}/webhooks', params, keyArgs] as const
}

export function getV4NodesRoomsRoomIdWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesRoomsRoomIdWebhooksQueryKey>
  >({
    queryKey: getV4NodesRoomsRoomIdWebhooksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes
        .rooms(params)
        .webhooks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesRoomsRoomIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesRoomsRoomIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesRoomsRoomIdWebhooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesRoomsRoomIdWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesRoomsRoomIdWebhooksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4NodesRoomsRoomIdWebhooksMutationKey() {
  return ['v4', '/v4/nodes/rooms/{room_id}/webhooks', 'PUT'] as const
}

export function getPutV4NodesRoomsRoomIdWebhooksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes.rooms>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4NodesRoomsRoomIdWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.rooms(params).webhooks.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4NodesRoomsRoomIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes.rooms>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes.rooms>['webhooks']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4NodesRoomsRoomIdWebhooksMutationOptions<TError, TOnMutateResult>(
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

export function getV4NodesSearchQueryKey(
  options: Parameters<typeof client.v4.nodes.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/search', keyArgs] as const
}

export function getV4NodesSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.search.get>>['error'], null>,
>(options: Parameters<typeof client.v4.nodes.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesSearchQueryKey>
  >({
    queryKey: getV4NodesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.nodes.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.nodes.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV4NodesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4NodesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.nodes.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV4NodesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4NodesZipMutationKey() {
  return ['v4', '/v4/nodes/zip', 'POST'] as const
}

export function getPostV4NodesZipMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.zip.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.zip.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.zip.post>[0]
      options?: Parameters<typeof client.v4.nodes.zip.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesZipMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.zip.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesZip<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.zip.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.nodes.zip.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.zip.post>[0]
          options?: Parameters<typeof client.v4.nodes.zip.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesZipMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4NodesZipDownloadMutationKey() {
  return ['v4', '/v4/nodes/zip/download', 'POST'] as const
}

export function getPostV4NodesZipDownloadMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.zip.download.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.nodes.zip.download.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.nodes.zip.download.post>[0]
      options?: Parameters<typeof client.v4.nodes.zip.download.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesZipDownloadMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes.zip.download.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesZipDownload<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.nodes.zip.download.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.nodes.zip.download.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.nodes.zip.download.post>[0]
          options?: Parameters<typeof client.v4.nodes.zip.download.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesZipDownloadMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4NodesNodeIdQueryKey(params: Parameters<typeof client.v4.nodes>[0]) {
  return ['v4', '/v4/nodes/{node_id}', params] as const
}

export function getV4NodesNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesNodeIdQueryKey>
  >({
    queryKey: getV4NodesNodeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .nodes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4NodesNodeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4NodesNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4NodesNodeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV4NodesNodeIdMutationKey() {
  return ['v4', '/v4/nodes/{node_id}', 'DELETE'] as const
}

export function getDeleteV4NodesNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesNodeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4NodesNodeIdCommentsQueryKey(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/{node_id}/comments', params, keyArgs] as const
}

export function getV4NodesNodeIdCommentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesNodeIdCommentsQueryKey>
  >({
    queryKey: getV4NodesNodeIdCommentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .nodes(params)
        .comments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesNodeIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesNodeIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesNodeIdComments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdCommentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesNodeIdCommentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4NodesNodeIdCommentsMutationKey() {
  return ['v4', '/v4/nodes/{node_id}/comments', 'POST'] as const
}

export function getPostV4NodesNodeIdCommentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesNodeIdCommentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes(params).comments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesNodeIdComments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['comments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes>['comments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesNodeIdCommentsMutationOptions<TError, TOnMutateResult>(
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

export function getPostV4NodesNodeIdCopyToMutationKey() {
  return ['v4', '/v4/nodes/{node_id}/copy_to', 'POST'] as const
}

export function getPostV4NodesNodeIdCopyToMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['copy_to']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['copy_to']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesNodeIdCopyToMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes(params).copy_to.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesNodeIdCopyTo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['copy_to']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['copy_to']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes>['copy_to']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesNodeIdCopyToMutationOptions<TError, TOnMutateResult>(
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

export function getV4NodesNodeIdDeletedNodesQueryKey(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/{node_id}/deleted_nodes', params, keyArgs] as const
}

export function getV4NodesNodeIdDeletedNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesNodeIdDeletedNodesQueryKey>
  >({
    queryKey: getV4NodesNodeIdDeletedNodesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .nodes(params)
        .deleted_nodes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesNodeIdDeletedNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdDeletedNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesNodeIdDeletedNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesNodeIdDeletedNodes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdDeletedNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesNodeIdDeletedNodesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV4NodesNodeIdDeletedNodesMutationKey() {
  return ['v4', '/v4/nodes/{node_id}/deleted_nodes', 'DELETE'] as const
}

export function getDeleteV4NodesNodeIdDeletedNodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesNodeIdDeletedNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes(params).deleted_nodes.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NodesNodeIdDeletedNodes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesNodeIdDeletedNodesMutationOptions<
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

export function getV4NodesNodeIdDeletedNodesVersionsQueryKey(
  params: Parameters<typeof client.v4.nodes>[0],
  options: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/nodes/{node_id}/deleted_nodes/versions', params, keyArgs] as const
}

export function getV4NodesNodeIdDeletedNodesVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesNodeIdDeletedNodesVersionsQueryKey>
  >({
    queryKey: getV4NodesNodeIdDeletedNodesVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .nodes(params)
        .deleted_nodes.versions.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesNodeIdDeletedNodesVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdDeletedNodesVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV4NodesNodeIdDeletedNodesVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesNodeIdDeletedNodesVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdDeletedNodesVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v4.nodes>['deleted_nodes']['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV4NodesNodeIdDeletedNodesVersionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4NodesNodeIdFavoriteMutationKey() {
  return ['v4', '/v4/nodes/{node_id}/favorite', 'POST'] as const
}

export function getPostV4NodesNodeIdFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesNodeIdFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes(params).favorite.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesNodeIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesNodeIdFavoriteMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4NodesNodeIdFavoriteMutationKey() {
  return ['v4', '/v4/nodes/{node_id}/favorite', 'DELETE'] as const
}

export function getDeleteV4NodesNodeIdFavoriteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4NodesNodeIdFavoriteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes(params).favorite.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4NodesNodeIdFavorite<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['favorite']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes>['favorite']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4NodesNodeIdFavoriteMutationOptions<TError, TOnMutateResult>(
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

export function getPostV4NodesNodeIdMoveToMutationKey() {
  return ['v4', '/v4/nodes/{node_id}/move_to', 'POST'] as const
}

export function getPostV4NodesNodeIdMoveToMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['move_to']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['move_to']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4NodesNodeIdMoveToMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.nodes(params).move_to.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4NodesNodeIdMoveTo<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['move_to']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['move_to']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.nodes>['move_to']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4NodesNodeIdMoveToMutationOptions<TError, TOnMutateResult>(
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

export function getV4NodesNodeIdParentsQueryKey(params: Parameters<typeof client.v4.nodes>[0]) {
  return ['v4', '/v4/nodes/{node_id}/parents', params] as const
}

export function getV4NodesNodeIdParentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: Parameters<ReturnType<typeof client.v4.nodes>['parents']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4NodesNodeIdParentsQueryKey>
  >({
    queryKey: getV4NodesNodeIdParentsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .nodes(params)
        .parents.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4NodesNodeIdParents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdParentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes>['parents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4NodesNodeIdParentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4NodesNodeIdParents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.nodes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.nodes>['parents']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4NodesNodeIdParentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.nodes>['parents']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4NodesNodeIdParentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ProvisioningCustomersQueryKey(
  options?: Parameters<typeof client.v4.provisioning.customers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/provisioning/customers', keyArgs] as const
}

export function getV4ProvisioningCustomersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.provisioning.customers.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ProvisioningCustomersQueryKey>
  >({
    queryKey: getV4ProvisioningCustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.provisioning.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ProvisioningCustomers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.provisioning.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ProvisioningCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ProvisioningCustomers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.provisioning.customers.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningCustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.provisioning.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ProvisioningCustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4ProvisioningCustomersMutationKey() {
  return ['v4', '/v4/provisioning/customers', 'POST'] as const
}

export function getPostV4ProvisioningCustomersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.provisioning.customers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.customers.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.provisioning.customers.post>[0]
      options?: Parameters<typeof client.v4.provisioning.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ProvisioningCustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ProvisioningCustomers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.provisioning.customers.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.provisioning.customers.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.provisioning.customers.post>[0]
          options?: Parameters<typeof client.v4.provisioning.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ProvisioningCustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4ProvisioningCustomersCustomerIdQueryKey(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/provisioning/customers/{customer_id}', params, keyArgs] as const
}

export function getV4ProvisioningCustomersCustomerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ProvisioningCustomersCustomerIdQueryKey>
  >({
    queryKey: getV4ProvisioningCustomersCustomerIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.provisioning
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ProvisioningCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningCustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ProvisioningCustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ProvisioningCustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningCustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ProvisioningCustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4ProvisioningCustomersCustomerIdMutationKey() {
  return ['v4', '/v4/provisioning/customers/{customer_id}', 'PUT'] as const
}

export function getPutV4ProvisioningCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.provisioning.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4ProvisioningCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning.customers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4ProvisioningCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4ProvisioningCustomersCustomerIdMutationOptions<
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

export function getDeleteV4ProvisioningCustomersCustomerIdMutationKey() {
  return ['v4', '/v4/provisioning/customers/{customer_id}', 'DELETE'] as const
}

export function getDeleteV4ProvisioningCustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.provisioning.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4ProvisioningCustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning.customers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4ProvisioningCustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4ProvisioningCustomersCustomerIdMutationOptions<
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

export function getV4ProvisioningCustomersCustomerIdCustomerAttributesQueryKey(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: Parameters<
    ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v4',
    '/v4/provisioning/customers/{customer_id}/customerAttributes',
    params,
    keyArgs,
  ] as const
}

export function getV4ProvisioningCustomersCustomerIdCustomerAttributesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: Parameters<
    ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ProvisioningCustomersCustomerIdCustomerAttributesQueryKey>
  >({
    queryKey: getV4ProvisioningCustomersCustomerIdCustomerAttributesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.provisioning
        .customers(params)
        .customerAttributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ProvisioningCustomersCustomerIdCustomerAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningCustomersCustomerIdCustomerAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ProvisioningCustomersCustomerIdCustomerAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ProvisioningCustomersCustomerIdCustomerAttributes<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningCustomersCustomerIdCustomerAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ProvisioningCustomersCustomerIdCustomerAttributesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4ProvisioningCustomersCustomerIdCustomerAttributesMutationKey() {
  return ['v4', '/v4/provisioning/customers/{customer_id}/customerAttributes', 'PUT'] as const
}

export function getPutV4ProvisioningCustomersCustomerIdCustomerAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.provisioning.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4ProvisioningCustomersCustomerIdCustomerAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning
        .customers(params)
        .customerAttributes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4ProvisioningCustomersCustomerIdCustomerAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['put']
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
  const mutationDefaults = getPutV4ProvisioningCustomersCustomerIdCustomerAttributesMutationOptions<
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

export function getPostV4ProvisioningCustomersCustomerIdCustomerAttributesMutationKey() {
  return ['v4', '/v4/provisioning/customers/{customer_id}/customerAttributes', 'POST'] as const
}

export function getPostV4ProvisioningCustomersCustomerIdCustomerAttributesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.provisioning.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ProvisioningCustomersCustomerIdCustomerAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning
        .customers(params)
        .customerAttributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ProvisioningCustomersCustomerIdCustomerAttributes<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']['post']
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
    getPostV4ProvisioningCustomersCustomerIdCustomerAttributesMutationOptions<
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

export function getDeleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyMutationKey() {
  return [
    'v4',
    '/v4/provisioning/customers/{customer_id}/customerAttributes/{key}',
    'DELETE',
  ] as const
}

export function getDeleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  params2: Parameters<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning
        .customers(params)
        .customerAttributes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4ProvisioningCustomersCustomerIdCustomerAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  params2: Parameters<ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.v4.provisioning.customers>['customerAttributes']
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
    getDeleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyMutationOptions<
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

export function getV4ProvisioningCustomersCustomerIdUsersQueryKey(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/provisioning/customers/{customer_id}/users', params, keyArgs] as const
}

export function getV4ProvisioningCustomersCustomerIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ProvisioningCustomersCustomerIdUsersQueryKey>
  >({
    queryKey: getV4ProvisioningCustomersCustomerIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.provisioning
        .customers(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ProvisioningCustomersCustomerIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningCustomersCustomerIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ProvisioningCustomersCustomerIdUsersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ProvisioningCustomersCustomerIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningCustomersCustomerIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.provisioning.customers>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ProvisioningCustomersCustomerIdUsersQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ProvisioningWebhooksQueryKey(
  options?: Parameters<typeof client.v4.provisioning.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/provisioning/webhooks', keyArgs] as const
}

export function getV4ProvisioningWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.provisioning.webhooks.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ProvisioningWebhooksQueryKey>
  >({
    queryKey: getV4ProvisioningWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.provisioning.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ProvisioningWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.provisioning.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4ProvisioningWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4ProvisioningWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.provisioning.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.provisioning.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4ProvisioningWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4ProvisioningWebhooksMutationKey() {
  return ['v4', '/v4/provisioning/webhooks', 'POST'] as const
}

export function getPostV4ProvisioningWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.webhooks.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.provisioning.webhooks.post>[0]
      options?: Parameters<typeof client.v4.provisioning.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ProvisioningWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ProvisioningWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.provisioning.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.provisioning.webhooks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.provisioning.webhooks.post>[0]
          options?: Parameters<typeof client.v4.provisioning.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4ProvisioningWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4ProvisioningWebhooksEventTypesQueryKey() {
  return ['v4', '/v4/provisioning/webhooks/event_types'] as const
}

export function getV4ProvisioningWebhooksEventTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.provisioning.webhooks.event_types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ProvisioningWebhooksEventTypesQueryKey>
  >({
    queryKey: getV4ProvisioningWebhooksEventTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.provisioning.webhooks.event_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ProvisioningWebhooksEventTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningWebhooksEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.provisioning.webhooks.event_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ProvisioningWebhooksEventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ProvisioningWebhooksEventTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.provisioning.webhooks.event_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningWebhooksEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.provisioning.webhooks.event_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ProvisioningWebhooksEventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ProvisioningWebhooksWebhookIdQueryKey(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
) {
  return ['v4', '/v4/provisioning/webhooks/{webhook_id}', params] as const
}

export function getV4ProvisioningWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ProvisioningWebhooksWebhookIdQueryKey>
  >({
    queryKey: getV4ProvisioningWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.provisioning
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ProvisioningWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ProvisioningWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ProvisioningWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ProvisioningWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ProvisioningWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4ProvisioningWebhooksWebhookIdMutationKey() {
  return ['v4', '/v4/provisioning/webhooks/{webhook_id}', 'PUT'] as const
}

export function getPutV4ProvisioningWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.provisioning.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4ProvisioningWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4ProvisioningWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4ProvisioningWebhooksWebhookIdMutationOptions<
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

export function getDeleteV4ProvisioningWebhooksWebhookIdMutationKey() {
  return ['v4', '/v4/provisioning/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteV4ProvisioningWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.provisioning.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4ProvisioningWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4ProvisioningWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.provisioning.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4ProvisioningWebhooksWebhookIdMutationOptions<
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

export function getPostV4ProvisioningWebhooksWebhookIdResetLifetimeMutationKey() {
  return ['v4', '/v4/provisioning/webhooks/{webhook_id}/reset_lifetime', 'POST'] as const
}

export function getPostV4ProvisioningWebhooksWebhookIdResetLifetimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.provisioning.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4ProvisioningWebhooksWebhookIdResetLifetimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.provisioning
        .webhooks(params)
        .reset_lifetime.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4ProvisioningWebhooksWebhookIdResetLifetime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.provisioning.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v4.provisioning.webhooks>['reset_lifetime']['post']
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
  const mutationDefaults = getPostV4ProvisioningWebhooksWebhookIdResetLifetimeMutationOptions<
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

export function getV4PublicSharesDownloadsAccessKeyQueryKey(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
) {
  return ['v4', '/v4/public/shares/downloads/{access_key}', params] as const
}

export function getV4PublicSharesDownloadsAccessKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicSharesDownloadsAccessKeyQueryKey>
  >({
    queryKey: getV4PublicSharesDownloadsAccessKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.shares
        .downloads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicSharesDownloadsAccessKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSharesDownloadsAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PublicSharesDownloadsAccessKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PublicSharesDownloadsAccessKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSharesDownloadsAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PublicSharesDownloadsAccessKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4PublicSharesDownloadsAccessKeyMutationKey() {
  return ['v4', '/v4/public/shares/downloads/{access_key}', 'POST'] as const
}

export function getPostV4PublicSharesDownloadsAccessKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.public.shares.downloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4PublicSharesDownloadsAccessKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.public.shares.downloads(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4PublicSharesDownloadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4PublicSharesDownloadsAccessKeyMutationOptions<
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

export function getHeadV4PublicSharesDownloadsAccessKeyQueryKey(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/public/shares/downloads/{access_key}', params, keyArgs] as const
}

export function getHeadV4PublicSharesDownloadsAccessKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadV4PublicSharesDownloadsAccessKeyQueryKey>
  >({
    queryKey: getHeadV4PublicSharesDownloadsAccessKeyQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.shares
        .downloads(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadV4PublicSharesDownloadsAccessKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV4PublicSharesDownloadsAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadV4PublicSharesDownloadsAccessKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadV4PublicSharesDownloadsAccessKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV4PublicSharesDownloadsAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.public.shares.downloads>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadV4PublicSharesDownloadsAccessKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4PublicSharesDownloadsAccessKeyTokenQueryKey(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v4',
    '/v4/public/shares/downloads/{access_key}/{token}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV4PublicSharesDownloadsAccessKeyTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicSharesDownloadsAccessKeyTokenQueryKey>
  >({
    queryKey: getV4PublicSharesDownloadsAccessKeyTokenQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.shares
        .downloads(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicSharesDownloadsAccessKeyToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSharesDownloadsAccessKeyTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PublicSharesDownloadsAccessKeyTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PublicSharesDownloadsAccessKeyToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSharesDownloadsAccessKeyTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PublicSharesDownloadsAccessKeyTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getHeadV4PublicSharesDownloadsAccessKeyTokenQueryKey(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v4',
    '/v4/public/shares/downloads/{access_key}/{token}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getHeadV4PublicSharesDownloadsAccessKeyTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadV4PublicSharesDownloadsAccessKeyTokenQueryKey>
  >({
    queryKey: getHeadV4PublicSharesDownloadsAccessKeyTokenQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.shares
        .downloads(params)(params2)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadV4PublicSharesDownloadsAccessKeyToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV4PublicSharesDownloadsAccessKeyTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getHeadV4PublicSharesDownloadsAccessKeyTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseHeadV4PublicSharesDownloadsAccessKeyToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.downloads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.downloads>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadV4PublicSharesDownloadsAccessKeyTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.public.shares.downloads>>['head']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getHeadV4PublicSharesDownloadsAccessKeyTokenQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4PublicSharesUploadsAccessKeyQueryKey(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
) {
  return ['v4', '/v4/public/shares/uploads/{access_key}', params] as const
}

export function getV4PublicSharesUploadsAccessKeyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicSharesUploadsAccessKeyQueryKey>
  >({
    queryKey: getV4PublicSharesUploadsAccessKeyQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.shares
        .uploads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicSharesUploadsAccessKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSharesUploadsAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PublicSharesUploadsAccessKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PublicSharesUploadsAccessKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSharesUploadsAccessKeyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PublicSharesUploadsAccessKeyQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4PublicSharesUploadsAccessKeyMutationKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}', 'POST'] as const
}

export function getPostV4PublicSharesUploadsAccessKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.public.shares.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4PublicSharesUploadsAccessKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.public.shares.uploads(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4PublicSharesUploadsAccessKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.public.shares.uploads>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4PublicSharesUploadsAccessKeyMutationOptions<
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

export function getV4PublicSharesUploadsAccessKeyUploadIdQueryKey(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
) {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}', params, params2] as const
}

export function getV4PublicSharesUploadsAccessKeyUploadIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicSharesUploadsAccessKeyUploadIdQueryKey>
  >({
    queryKey: getV4PublicSharesUploadsAccessKeyUploadIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.shares
        .uploads(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicSharesUploadsAccessKeyUploadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSharesUploadsAccessKeyUploadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PublicSharesUploadsAccessKeyUploadIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PublicSharesUploadsAccessKeyUploadId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSharesUploadsAccessKeyUploadIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PublicSharesUploadsAccessKeyUploadIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4PublicSharesUploadsAccessKeyUploadIdMutationKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}', 'PUT'] as const
}

export function getPutV4PublicSharesUploadsAccessKeyUploadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4PublicSharesUploadsAccessKeyUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.public.shares
        .uploads(params)(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4PublicSharesUploadsAccessKeyUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['put']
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
  const mutationDefaults = getPutV4PublicSharesUploadsAccessKeyUploadIdMutationOptions<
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

export function getPostV4PublicSharesUploadsAccessKeyUploadIdMutationKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}', 'POST'] as const
}

export function getPostV4PublicSharesUploadsAccessKeyUploadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4PublicSharesUploadsAccessKeyUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.public.shares
        .uploads(params)(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4PublicSharesUploadsAccessKeyUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['post']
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
  const mutationDefaults = getPostV4PublicSharesUploadsAccessKeyUploadIdMutationOptions<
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

export function getDeleteV4PublicSharesUploadsAccessKeyUploadIdMutationKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}', 'DELETE'] as const
}

export function getDeleteV4PublicSharesUploadsAccessKeyUploadIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4PublicSharesUploadsAccessKeyUploadIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.public.shares
        .uploads(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4PublicSharesUploadsAccessKeyUploadId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['delete']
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
  const mutationDefaults = getDeleteV4PublicSharesUploadsAccessKeyUploadIdMutationOptions<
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

export function getPutV4PublicSharesUploadsAccessKeyUploadIdS3MutationKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}/s3', 'PUT'] as const
}

export function getPutV4PublicSharesUploadsAccessKeyUploadIdS3MutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4PublicSharesUploadsAccessKeyUploadIdS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.public.shares
        .uploads(params)(params2)
        .s3.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4PublicSharesUploadsAccessKeyUploadIdS3<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3']['put']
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
  const mutationDefaults = getPutV4PublicSharesUploadsAccessKeyUploadIdS3MutationOptions<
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

export function getPostV4PublicSharesUploadsAccessKeyUploadIdS3UrlsMutationKey() {
  return ['v4', '/v4/public/shares/uploads/{access_key}/{upload_id}/s3_urls', 'POST'] as const
}

export function getPostV4PublicSharesUploadsAccessKeyUploadIdS3UrlsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4PublicSharesUploadsAccessKeyUploadIdS3UrlsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.public.shares
        .uploads(params)(params2)
        .s3_urls.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4PublicSharesUploadsAccessKeyUploadIdS3Urls<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.public.shares.uploads>[0],
  params2: Parameters<ReturnType<typeof client.v4.public.shares.uploads>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v4.public.shares.uploads>>['s3_urls']['post']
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
  const mutationDefaults = getPostV4PublicSharesUploadsAccessKeyUploadIdS3UrlsMutationOptions<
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

export function getV4PublicSoftwareThirdPartyDependenciesQueryKey() {
  return ['v4', '/v4/public/software/third_party_dependencies'] as const
}

export function getV4PublicSoftwareThirdPartyDependenciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.public.software.third_party_dependencies.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicSoftwareThirdPartyDependenciesQueryKey>
  >({
    queryKey: getV4PublicSoftwareThirdPartyDependenciesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.software.third_party_dependencies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicSoftwareThirdPartyDependencies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSoftwareThirdPartyDependenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.software.third_party_dependencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PublicSoftwareThirdPartyDependenciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PublicSoftwareThirdPartyDependencies<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.software.third_party_dependencies.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSoftwareThirdPartyDependenciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.software.third_party_dependencies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PublicSoftwareThirdPartyDependenciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4PublicSoftwareVersionQueryKey() {
  return ['v4', '/v4/public/software/version'] as const
}

export function getV4PublicSoftwareVersionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.version.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.public.software.version.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicSoftwareVersionQueryKey>
  >({
    queryKey: getV4PublicSoftwareVersionQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.software.version.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicSoftwareVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.version.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSoftwareVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.software.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4PublicSoftwareVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PublicSoftwareVersion<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.software.version.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.software.version.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSoftwareVersionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.software.version.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4PublicSoftwareVersionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4PublicSystemInfoQueryKey(
  options?: Parameters<typeof client.v4.public.system.info.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/public/system/info', keyArgs] as const
}

export function getV4PublicSystemInfoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.system.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.system.info.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.public.system.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.public.system.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicSystemInfoQueryKey>
  >({
    queryKey: getV4PublicSystemInfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.system.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicSystemInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.system.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.system.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4PublicSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PublicSystemInfo<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.system.info.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.system.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.system.info.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSystemInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.system.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4PublicSystemInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4PublicSystemInfoAuthAdQueryKey(
  options?: Parameters<typeof client.v4.public.system.info.auth.ad.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/public/system/info/auth/ad', keyArgs] as const
}

export function getV4PublicSystemInfoAuthAdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.public.system.info.auth.ad.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicSystemInfoAuthAdQueryKey>
  >({
    queryKey: getV4PublicSystemInfoAuthAdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.system.info.auth.ad.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicSystemInfoAuthAd<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSystemInfoAuthAdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.system.info.auth.ad.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4PublicSystemInfoAuthAdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PublicSystemInfoAuthAd<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.system.info.auth.ad.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSystemInfoAuthAdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.system.info.auth.ad.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4PublicSystemInfoAuthAdQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4PublicSystemInfoAuthOpenidQueryKey(
  options?: Parameters<typeof client.v4.public.system.info.auth.openid.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/public/system/info/auth/openid', keyArgs] as const
}

export function getV4PublicSystemInfoAuthOpenidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.public.system.info.auth.openid.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicSystemInfoAuthOpenidQueryKey>
  >({
    queryKey: getV4PublicSystemInfoAuthOpenidQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.system.info.auth.openid.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicSystemInfoAuthOpenid<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSystemInfoAuthOpenidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.system.info.auth.openid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4PublicSystemInfoAuthOpenidQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4PublicSystemInfoAuthOpenid<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.public.system.info.auth.openid.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicSystemInfoAuthOpenidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.system.info.auth.openid.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4PublicSystemInfoAuthOpenidQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4PublicTimeQueryKey() {
  return ['v4', '/v4/public/time'] as const
}

export function getV4PublicTimeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.time.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.public.time.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4PublicTimeQueryKey>
  >({
    queryKey: getV4PublicTimeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.public.time.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4PublicTime<
  TData = Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.time.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4PublicTimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4PublicTime<
  TData = Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.public.time.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.public.time.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4PublicTimeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.public.time.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4PublicTimeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4ResourcesUserNotificationsScopesQueryKey() {
  return ['v4', '/v4/resources/user/notifications/scopes'] as const
}

export function getV4ResourcesUserNotificationsScopesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.resources.user.notifications.scopes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ResourcesUserNotificationsScopesQueryKey>
  >({
    queryKey: getV4ResourcesUserNotificationsScopesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.resources.user.notifications.scopes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4ResourcesUserNotificationsScopes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ResourcesUserNotificationsScopesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.resources.user.notifications.scopes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ResourcesUserNotificationsScopesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ResourcesUserNotificationsScopes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.resources.user.notifications.scopes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ResourcesUserNotificationsScopesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.resources.user.notifications.scopes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ResourcesUserNotificationsScopesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4ResourcesUsersUserIdAvatarUuidQueryKey(
  params: Parameters<typeof client.v4.resources.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.resources.users>['avatar']>[0],
) {
  return ['v4', '/v4/resources/users/{user_id}/avatar/{uuid}', params, params2] as const
}

export function getV4ResourcesUsersUserIdAvatarUuidQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resources.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.resources.users>['avatar']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4ResourcesUsersUserIdAvatarUuidQueryKey>
  >({
    queryKey: getV4ResourcesUsersUserIdAvatarUuidQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.resources
        .users(params)
        .avatar(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4ResourcesUsersUserIdAvatarUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resources.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.resources.users>['avatar']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ResourcesUsersUserIdAvatarUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4ResourcesUsersUserIdAvatarUuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4ResourcesUsersUserIdAvatarUuid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.resources.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.resources.users>['avatar']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4ResourcesUsersUserIdAvatarUuidQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v4.resources.users>['avatar']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4ResourcesUsersUserIdAvatarUuidQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4RolesQueryKey() {
  return ['v4', '/v4/roles'] as const
}

export function getV4RolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4RolesQueryKey>
  >({
    queryKey: getV4RolesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Roles<
  TData = Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4RolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4RolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Roles<
  TData = Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4RolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4RolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4RolesRoleIdGroupsQueryKey(
  params: Parameters<typeof client.v4.roles>[0],
  options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/roles/{role_id}/groups', params, keyArgs] as const
}

export function getV4RolesRoleIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4RolesRoleIdGroupsQueryKey>
  >({
    queryKey: getV4RolesRoleIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .roles(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4RolesRoleIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4RolesRoleIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4RolesRoleIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4RolesRoleIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4RolesRoleIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4RolesRoleIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4RolesRoleIdGroupsMutationKey() {
  return ['v4', '/v4/roles/{role_id}/groups', 'POST'] as const
}

export function getPostV4RolesRoleIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4RolesRoleIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.roles(params).groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4RolesRoleIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4RolesRoleIdGroupsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4RolesRoleIdGroupsMutationKey() {
  return ['v4', '/v4/roles/{role_id}/groups', 'DELETE'] as const
}

export function getDeleteV4RolesRoleIdGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4RolesRoleIdGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.roles(params).groups.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4RolesRoleIdGroups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.roles>['groups']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.roles>['groups']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4RolesRoleIdGroupsMutationOptions<TError, TOnMutateResult>(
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

export function getV4RolesRoleIdUsersQueryKey(
  params: Parameters<typeof client.v4.roles>[0],
  options?: Parameters<ReturnType<typeof client.v4.roles>['users']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/roles/{role_id}/users', params, keyArgs] as const
}

export function getV4RolesRoleIdUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: Parameters<ReturnType<typeof client.v4.roles>['users']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4RolesRoleIdUsersQueryKey>
  >({
    queryKey: getV4RolesRoleIdUsersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .roles(params)
        .users.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4RolesRoleIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4RolesRoleIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.roles>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4RolesRoleIdUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4RolesRoleIdUsers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4RolesRoleIdUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.roles>['users']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4RolesRoleIdUsersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4RolesRoleIdUsersMutationKey() {
  return ['v4', '/v4/roles/{role_id}/users', 'POST'] as const
}

export function getPostV4RolesRoleIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4RolesRoleIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.roles(params).users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4RolesRoleIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.roles>['users']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4RolesRoleIdUsersMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4RolesRoleIdUsersMutationKey() {
  return ['v4', '/v4/roles/{role_id}/users', 'DELETE'] as const
}

export function getDeleteV4RolesRoleIdUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4RolesRoleIdUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.roles(params).users.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4RolesRoleIdUsers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.roles>['users']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.roles>['users']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4RolesRoleIdUsersMutationOptions<TError, TOnMutateResult>(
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

export function getV4SettingsQueryKey() {
  return ['v4', '/v4/settings'] as const
}

export function getV4SettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4SettingsQueryKey>
  >({
    queryKey: getV4SettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Settings<
  TData = Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Settings<
  TData = Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4SettingsMutationKey() {
  return ['v4', '/v4/settings', 'PUT'] as const
}

export function getPutV4SettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.settings.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.settings.put>[0]
      options?: Parameters<typeof client.v4.settings.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.settings.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4Settings<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.settings.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.settings.put>[0]
          options?: Parameters<typeof client.v4.settings.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SettingsKeypairQueryKey(
  options?: Parameters<typeof client.v4.settings.keypair.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/settings/keypair', keyArgs] as const
}

export function getV4SettingsKeypairQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.keypair.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.settings.keypair.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4SettingsKeypairQueryKey>
  >({
    queryKey: getV4SettingsKeypairQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.settings.keypair.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SettingsKeypair<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.keypair.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.keypair.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsKeypairQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.keypair.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SettingsKeypairQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SettingsKeypair<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.keypair.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.keypair.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsKeypairQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.keypair.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SettingsKeypairQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4SettingsKeypairMutationKey() {
  return ['v4', '/v4/settings/keypair', 'POST'] as const
}

export function getPostV4SettingsKeypairMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.settings.keypair.post>[0]
      options?: Parameters<typeof client.v4.settings.keypair.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SettingsKeypairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.settings.keypair.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SettingsKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.keypair.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.settings.keypair.post>[0]
          options?: Parameters<typeof client.v4.settings.keypair.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SettingsKeypairMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4SettingsKeypairMutationKey() {
  return ['v4', '/v4/settings/keypair', 'DELETE'] as const
}

export function getDeleteV4SettingsKeypairMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypair.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v4.settings.keypair.delete>[0]
      options?: Parameters<typeof client.v4.settings.keypair.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SettingsKeypairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.settings.keypair.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SettingsKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypair.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.keypair.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v4.settings.keypair.delete>[0]
          options?: Parameters<typeof client.v4.settings.keypair.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4SettingsKeypairMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SettingsKeypairsQueryKey() {
  return ['v4', '/v4/settings/keypairs'] as const
}

export function getV4SettingsKeypairsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.settings.keypairs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4SettingsKeypairsQueryKey>
  >({
    queryKey: getV4SettingsKeypairsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.settings.keypairs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SettingsKeypairs<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsKeypairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.keypairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SettingsKeypairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SettingsKeypairs<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.keypairs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsKeypairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.keypairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SettingsKeypairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4SettingsKeypairsMutationKey() {
  return ['v4', '/v4/settings/keypairs', 'POST'] as const
}

export function getPostV4SettingsKeypairsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypairs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.settings.keypairs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.settings.keypairs.post>[0]
      options?: Parameters<typeof client.v4.settings.keypairs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SettingsKeypairsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.settings.keypairs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SettingsKeypairs<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.keypairs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.keypairs.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.settings.keypairs.post>[0]
          options?: Parameters<typeof client.v4.settings.keypairs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SettingsKeypairsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SettingsNotificationsChannelsQueryKey() {
  return ['v4', '/v4/settings/notifications/channels'] as const
}

export function getV4SettingsNotificationsChannelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.settings.notifications.channels.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SettingsNotificationsChannelsQueryKey>
  >({
    queryKey: getV4SettingsNotificationsChannelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.settings.notifications.channels.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SettingsNotificationsChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsNotificationsChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.notifications.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SettingsNotificationsChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SettingsNotificationsChannels<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.notifications.channels.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsNotificationsChannelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.notifications.channels.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SettingsNotificationsChannelsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SettingsNotificationsChannelsMutationKey() {
  return ['v4', '/v4/settings/notifications/channels', 'PUT'] as const
}

export function getPutV4SettingsNotificationsChannelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.settings.notifications.channels.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.settings.notifications.channels.put>[0]
      options?: Parameters<typeof client.v4.settings.notifications.channels.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SettingsNotificationsChannelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.settings.notifications.channels.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SettingsNotificationsChannels<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.notifications.channels.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.notifications.channels.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.settings.notifications.channels.put>[0]
          options?: Parameters<typeof client.v4.settings.notifications.channels.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SettingsNotificationsChannelsMutationOptions<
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

export function getV4SettingsWebhooksQueryKey(
  options?: Parameters<typeof client.v4.settings.webhooks.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/settings/webhooks', keyArgs] as const
}

export function getV4SettingsWebhooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.settings.webhooks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4SettingsWebhooksQueryKey>
  >({
    queryKey: getV4SettingsWebhooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.settings.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SettingsWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SettingsWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SettingsWebhooks<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.webhooks.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsWebhooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SettingsWebhooksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4SettingsWebhooksMutationKey() {
  return ['v4', '/v4/settings/webhooks', 'POST'] as const
}

export function getPostV4SettingsWebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.settings.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.settings.webhooks.post>[0]
      options?: Parameters<typeof client.v4.settings.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SettingsWebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.settings.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SettingsWebhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.settings.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.webhooks.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.settings.webhooks.post>[0]
          options?: Parameters<typeof client.v4.settings.webhooks.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SettingsWebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SettingsWebhooksEventTypesQueryKey() {
  return ['v4', '/v4/settings/webhooks/event_types'] as const
}

export function getV4SettingsWebhooksEventTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.settings.webhooks.event_types.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SettingsWebhooksEventTypesQueryKey>
  >({
    queryKey: getV4SettingsWebhooksEventTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.settings.webhooks.event_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SettingsWebhooksEventTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsWebhooksEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.webhooks.event_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SettingsWebhooksEventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SettingsWebhooksEventTypes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.settings.webhooks.event_types.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsWebhooksEventTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.settings.webhooks.event_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SettingsWebhooksEventTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4SettingsWebhooksWebhookIdQueryKey(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
) {
  return ['v4', '/v4/settings/webhooks/{webhook_id}', params] as const
}

export function getV4SettingsWebhooksWebhookIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SettingsWebhooksWebhookIdQueryKey>
  >({
    queryKey: getV4SettingsWebhooksWebhookIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.settings
        .webhooks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SettingsWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SettingsWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SettingsWebhooksWebhookId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SettingsWebhooksWebhookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SettingsWebhooksWebhookIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SettingsWebhooksWebhookIdMutationKey() {
  return ['v4', '/v4/settings/webhooks/{webhook_id}', 'PUT'] as const
}

export function getPutV4SettingsWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.settings.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SettingsWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.settings.webhooks(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SettingsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SettingsWebhooksWebhookIdMutationOptions<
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

export function getDeleteV4SettingsWebhooksWebhookIdMutationKey() {
  return ['v4', '/v4/settings/webhooks/{webhook_id}', 'DELETE'] as const
}

export function getDeleteV4SettingsWebhooksWebhookIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.settings.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SettingsWebhooksWebhookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.settings.webhooks(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SettingsWebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4SettingsWebhooksWebhookIdMutationOptions<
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

export function getPostV4SettingsWebhooksWebhookIdResetLifetimeMutationKey() {
  return ['v4', '/v4/settings/webhooks/{webhook_id}/reset_lifetime', 'POST'] as const
}

export function getPostV4SettingsWebhooksWebhookIdResetLifetimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.settings.webhooks>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SettingsWebhooksWebhookIdResetLifetimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.settings
        .webhooks(params)
        .reset_lifetime.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SettingsWebhooksWebhookIdResetLifetime<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.settings.webhooks>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v4.settings.webhooks>['reset_lifetime']['post']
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
  const mutationDefaults = getPostV4SettingsWebhooksWebhookIdResetLifetimeMutationOptions<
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

export function getV4SharesDownloadsQueryKey(
  options?: Parameters<typeof client.v4.shares.downloads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/shares/downloads', keyArgs] as const
}

export function getV4SharesDownloadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.shares.downloads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.shares.downloads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4SharesDownloadsQueryKey>
  >({
    queryKey: getV4SharesDownloadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.shares.downloads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SharesDownloads<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.shares.downloads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.shares.downloads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesDownloadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.shares.downloads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SharesDownloadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SharesDownloads<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.shares.downloads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.shares.downloads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesDownloadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.shares.downloads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SharesDownloadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4SharesDownloadsMutationKey() {
  return ['v4', '/v4/shares/downloads', 'PUT'] as const
}

export function getPutV4SharesDownloadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.shares.downloads.put>[0]
      options?: Parameters<typeof client.v4.shares.downloads.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SharesDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.downloads.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SharesDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.shares.downloads.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.shares.downloads.put>[0]
          options?: Parameters<typeof client.v4.shares.downloads.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SharesDownloadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4SharesDownloadsMutationKey() {
  return ['v4', '/v4/shares/downloads', 'POST'] as const
}

export function getPostV4SharesDownloadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.shares.downloads.post>[0]
      options?: Parameters<typeof client.v4.shares.downloads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SharesDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.downloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SharesDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.shares.downloads.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.shares.downloads.post>[0]
          options?: Parameters<typeof client.v4.shares.downloads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SharesDownloadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4SharesDownloadsMutationKey() {
  return ['v4', '/v4/shares/downloads', 'DELETE'] as const
}

export function getDeleteV4SharesDownloadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.shares.downloads.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.shares.downloads.delete>[0]
      options?: Parameters<typeof client.v4.shares.downloads.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SharesDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.downloads.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SharesDownloads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.downloads.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.shares.downloads.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.shares.downloads.delete>[0]
          options?: Parameters<typeof client.v4.shares.downloads.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4SharesDownloadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SharesDownloadsShareIdQueryKey(
  params: Parameters<typeof client.v4.shares.downloads>[0],
) {
  return ['v4', '/v4/shares/downloads/{share_id}', params] as const
}

export function getV4SharesDownloadsShareIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SharesDownloadsShareIdQueryKey>
  >({
    queryKey: getV4SharesDownloadsShareIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.shares
        .downloads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SharesDownloadsShareId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesDownloadsShareIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SharesDownloadsShareIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SharesDownloadsShareId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesDownloadsShareIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SharesDownloadsShareIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SharesDownloadsShareIdMutationKey() {
  return ['v4', '/v4/shares/downloads/{share_id}', 'PUT'] as const
}

export function getPutV4SharesDownloadsShareIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.shares.downloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SharesDownloadsShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.downloads(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SharesDownloadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SharesDownloadsShareIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4SharesDownloadsShareIdMutationKey() {
  return ['v4', '/v4/shares/downloads/{share_id}', 'DELETE'] as const
}

export function getDeleteV4SharesDownloadsShareIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.shares.downloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SharesDownloadsShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.downloads(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SharesDownloadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4SharesDownloadsShareIdMutationOptions<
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

export function getPostV4SharesDownloadsShareIdEmailMutationKey() {
  return ['v4', '/v4/shares/downloads/{share_id}/email', 'POST'] as const
}

export function getPostV4SharesDownloadsShareIdEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.shares.downloads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SharesDownloadsShareIdEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.downloads(params).email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SharesDownloadsShareIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['email']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['email']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SharesDownloadsShareIdEmailMutationOptions<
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

export function getV4SharesDownloadsShareIdQrQueryKey(
  params: Parameters<typeof client.v4.shares.downloads>[0],
) {
  return ['v4', '/v4/shares/downloads/{share_id}/qr', params] as const
}

export function getV4SharesDownloadsShareIdQrQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SharesDownloadsShareIdQrQueryKey>
  >({
    queryKey: getV4SharesDownloadsShareIdQrQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.shares
        .downloads(params)
        .qr.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SharesDownloadsShareIdQr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesDownloadsShareIdQrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SharesDownloadsShareIdQrQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SharesDownloadsShareIdQr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.downloads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesDownloadsShareIdQrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.shares.downloads>['qr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SharesDownloadsShareIdQrQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4SharesUploadsQueryKey(
  options?: Parameters<typeof client.v4.shares.uploads.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/shares/uploads', keyArgs] as const
}

export function getV4SharesUploadsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.shares.uploads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.shares.uploads.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4SharesUploadsQueryKey>
  >({
    queryKey: getV4SharesUploadsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.shares.uploads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SharesUploads<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.shares.uploads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesUploadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.shares.uploads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SharesUploadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SharesUploads<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.shares.uploads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesUploadsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.shares.uploads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SharesUploadsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4SharesUploadsMutationKey() {
  return ['v4', '/v4/shares/uploads', 'PUT'] as const
}

export function getPutV4SharesUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.shares.uploads.put>[0]
      options?: Parameters<typeof client.v4.shares.uploads.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SharesUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.uploads.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SharesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.shares.uploads.put>[0]
          options?: Parameters<typeof client.v4.shares.uploads.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SharesUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4SharesUploadsMutationKey() {
  return ['v4', '/v4/shares/uploads', 'POST'] as const
}

export function getPostV4SharesUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.shares.uploads.post>[0]
      options?: Parameters<typeof client.v4.shares.uploads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SharesUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.uploads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SharesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.shares.uploads.post>[0]
          options?: Parameters<typeof client.v4.shares.uploads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SharesUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4SharesUploadsMutationKey() {
  return ['v4', '/v4/shares/uploads', 'DELETE'] as const
}

export function getDeleteV4SharesUploadsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.shares.uploads.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.shares.uploads.delete>[0]
      options?: Parameters<typeof client.v4.shares.uploads.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SharesUploadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.uploads.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SharesUploads<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.shares.uploads.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.shares.uploads.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.shares.uploads.delete>[0]
          options?: Parameters<typeof client.v4.shares.uploads.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4SharesUploadsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SharesUploadsShareIdQueryKey(
  params: Parameters<typeof client.v4.shares.uploads>[0],
) {
  return ['v4', '/v4/shares/uploads/{share_id}', params] as const
}

export function getV4SharesUploadsShareIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SharesUploadsShareIdQueryKey>
  >({
    queryKey: getV4SharesUploadsShareIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.shares
        .uploads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SharesUploadsShareId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesUploadsShareIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SharesUploadsShareIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SharesUploadsShareId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesUploadsShareIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SharesUploadsShareIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SharesUploadsShareIdMutationKey() {
  return ['v4', '/v4/shares/uploads/{share_id}', 'PUT'] as const
}

export function getPutV4SharesUploadsShareIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.shares.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SharesUploadsShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.uploads(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SharesUploadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SharesUploadsShareIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4SharesUploadsShareIdMutationKey() {
  return ['v4', '/v4/shares/uploads/{share_id}', 'DELETE'] as const
}

export function getDeleteV4SharesUploadsShareIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.shares.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SharesUploadsShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.uploads(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SharesUploadsShareId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4SharesUploadsShareIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV4SharesUploadsShareIdEmailMutationKey() {
  return ['v4', '/v4/shares/uploads/{share_id}/email', 'POST'] as const
}

export function getPostV4SharesUploadsShareIdEmailMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.shares.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['email']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SharesUploadsShareIdEmailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.shares.uploads(params).email.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SharesUploadsShareIdEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['email']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['email']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['email']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SharesUploadsShareIdEmailMutationOptions<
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

export function getV4SharesUploadsShareIdQrQueryKey(
  params: Parameters<typeof client.v4.shares.uploads>[0],
) {
  return ['v4', '/v4/shares/uploads/{share_id}/qr', params] as const
}

export function getV4SharesUploadsShareIdQrQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SharesUploadsShareIdQrQueryKey>
  >({
    queryKey: getV4SharesUploadsShareIdQrQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.shares
        .uploads(params)
        .qr.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SharesUploadsShareIdQr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesUploadsShareIdQrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SharesUploadsShareIdQrQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SharesUploadsShareIdQr<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.shares.uploads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SharesUploadsShareIdQrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.shares.uploads>['qr']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SharesUploadsShareIdQrQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4SystemConfigActionsTestAdMutationKey() {
  return ['v4', '/v4/system/config/actions/test/ad', 'POST'] as const
}

export function getPostV4SystemConfigActionsTestAdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.actions.test.ad.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.actions.test.ad.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.actions.test.ad.post>[0]
      options?: Parameters<typeof client.v4.system.config.actions.test.ad.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SystemConfigActionsTestAdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.actions.test.ad.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SystemConfigActionsTestAd<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.actions.test.ad.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.actions.test.ad.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.actions.test.ad.post>[0]
          options?: Parameters<typeof client.v4.system.config.actions.test.ad.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SystemConfigActionsTestAdMutationOptions<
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

export function getPostV4SystemConfigActionsTestRadiusMutationKey() {
  return ['v4', '/v4/system/config/actions/test/radius', 'POST'] as const
}

export function getPostV4SystemConfigActionsTestRadiusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.actions.test.radius.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.actions.test.radius.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[0]
      options?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SystemConfigActionsTestRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.actions.test.radius.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SystemConfigActionsTestRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.actions.test.radius.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.actions.test.radius.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[0]
          options?: Parameters<typeof client.v4.system.config.actions.test.radius.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SystemConfigActionsTestRadiusMutationOptions<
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

export function getV4SystemConfigAuthAdsQueryKey() {
  return ['v4', '/v4/system/config/auth/ads'] as const
}

export function getV4SystemConfigAuthAdsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.system.config.auth.ads.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigAuthAdsQueryKey>
  >({
    queryKey: getV4SystemConfigAuthAdsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.auth.ads.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigAuthAds<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthAdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.auth.ads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SystemConfigAuthAdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigAuthAds<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.ads.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthAdsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.auth.ads.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SystemConfigAuthAdsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4SystemConfigAuthAdsMutationKey() {
  return ['v4', '/v4/system/config/auth/ads', 'POST'] as const
}

export function getPostV4SystemConfigAuthAdsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.ads.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.ads.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.auth.ads.post>[0]
      options?: Parameters<typeof client.v4.system.config.auth.ads.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SystemConfigAuthAdsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.auth.ads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SystemConfigAuthAds<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.ads.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.ads.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.auth.ads.post>[0]
          options?: Parameters<typeof client.v4.system.config.auth.ads.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SystemConfigAuthAdsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SystemConfigAuthAdsAdIdQueryKey(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
) {
  return ['v4', '/v4/system/config/auth/ads/{ad_id}', params] as const
}

export function getV4SystemConfigAuthAdsAdIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
  options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigAuthAdsAdIdQueryKey>
  >({
    queryKey: getV4SystemConfigAuthAdsAdIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.auth
        .ads(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigAuthAdsAdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthAdsAdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigAuthAdsAdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigAuthAdsAdId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthAdsAdIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigAuthAdsAdIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigAuthAdsAdIdMutationKey() {
  return ['v4', '/v4/system/config/auth/ads/{ad_id}', 'PUT'] as const
}

export function getPutV4SystemConfigAuthAdsAdIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.system.config.auth.ads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigAuthAdsAdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.auth.ads(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigAuthAdsAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigAuthAdsAdIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV4SystemConfigAuthAdsAdIdMutationKey() {
  return ['v4', '/v4/system/config/auth/ads/{ad_id}', 'DELETE'] as const
}

export function getDeleteV4SystemConfigAuthAdsAdIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.system.config.auth.ads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SystemConfigAuthAdsAdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.auth.ads(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SystemConfigAuthAdsAdId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.system.config.auth.ads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.system.config.auth.ads>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4SystemConfigAuthAdsAdIdMutationOptions<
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

export function getV4SystemConfigAuthOpenidIdpsQueryKey() {
  return ['v4', '/v4/system/config/auth/openid/idps'] as const
}

export function getV4SystemConfigAuthOpenidIdpsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.auth.openid.idps.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigAuthOpenidIdpsQueryKey>
  >({
    queryKey: getV4SystemConfigAuthOpenidIdpsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.auth.openid.idps.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigAuthOpenidIdps<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthOpenidIdpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.auth.openid.idps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigAuthOpenidIdpsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigAuthOpenidIdps<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthOpenidIdpsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.auth.openid.idps.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigAuthOpenidIdpsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4SystemConfigAuthOpenidIdpsMutationKey() {
  return ['v4', '/v4/system/config/auth/openid/idps', 'POST'] as const
}

export function getPostV4SystemConfigAuthOpenidIdpsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[0]
      options?: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SystemConfigAuthOpenidIdpsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.auth.openid.idps.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SystemConfigAuthOpenidIdps<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.openid.idps.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[0]
          options?: Parameters<typeof client.v4.system.config.auth.openid.idps.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SystemConfigAuthOpenidIdpsMutationOptions<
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

export function getV4SystemConfigAuthOpenidIdpsIdpIdQueryKey(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
) {
  return ['v4', '/v4/system/config/auth/openid/idps/{idp_id}', params] as const
}

export function getV4SystemConfigAuthOpenidIdpsIdpIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
  options?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigAuthOpenidIdpsIdpIdQueryKey>
  >({
    queryKey: getV4SystemConfigAuthOpenidIdpsIdpIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.auth.openid
        .idps(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigAuthOpenidIdpsIdpId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthOpenidIdpsIdpIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigAuthOpenidIdpsIdpIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigAuthOpenidIdpsIdpId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthOpenidIdpsIdpIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigAuthOpenidIdpsIdpIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigAuthOpenidIdpsIdpIdMutationKey() {
  return ['v4', '/v4/system/config/auth/openid/idps/{idp_id}', 'PUT'] as const
}

export function getPutV4SystemConfigAuthOpenidIdpsIdpIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigAuthOpenidIdpsIdpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.auth.openid
        .idps(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigAuthOpenidIdpsIdpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.v4.system.config.auth.openid.idps>['put']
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
  const mutationDefaults = getPutV4SystemConfigAuthOpenidIdpsIdpIdMutationOptions<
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

export function getDeleteV4SystemConfigAuthOpenidIdpsIdpIdMutationKey() {
  return ['v4', '/v4/system/config/auth/openid/idps/{idp_id}', 'DELETE'] as const
}

export function getDeleteV4SystemConfigAuthOpenidIdpsIdpIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SystemConfigAuthOpenidIdpsIdpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.auth.openid
        .idps(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SystemConfigAuthOpenidIdpsIdpId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.system.config.auth.openid.idps>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v4.system.config.auth.openid.idps>['delete']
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
  const mutationDefaults = getDeleteV4SystemConfigAuthOpenidIdpsIdpIdMutationOptions<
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

export function getV4SystemConfigAuthRadiusQueryKey() {
  return ['v4', '/v4/system/config/auth/radius'] as const
}

export function getV4SystemConfigAuthRadiusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.auth.radius.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigAuthRadiusQueryKey>
  >({
    queryKey: getV4SystemConfigAuthRadiusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.auth.radius.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigAuthRadius<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthRadiusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.auth.radius.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SystemConfigAuthRadiusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigAuthRadius<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.radius.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigAuthRadiusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.auth.radius.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SystemConfigAuthRadiusQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4SystemConfigAuthRadiusMutationKey() {
  return ['v4', '/v4/system/config/auth/radius', 'PUT'] as const
}

export function getPutV4SystemConfigAuthRadiusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.radius.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.auth.radius.put>[0]
      options?: Parameters<typeof client.v4.system.config.auth.radius.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigAuthRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.auth.radius.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigAuthRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.radius.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.auth.radius.put>[0]
          options?: Parameters<typeof client.v4.system.config.auth.radius.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigAuthRadiusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4SystemConfigAuthRadiusMutationKey() {
  return ['v4', '/v4/system/config/auth/radius', 'POST'] as const
}

export function getPostV4SystemConfigAuthRadiusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.radius.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.auth.radius.post>[0]
      options?: Parameters<typeof client.v4.system.config.auth.radius.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SystemConfigAuthRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.auth.radius.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SystemConfigAuthRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.radius.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.auth.radius.post>[0]
          options?: Parameters<typeof client.v4.system.config.auth.radius.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SystemConfigAuthRadiusMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4SystemConfigAuthRadiusMutationKey() {
  return ['v4', '/v4/system/config/auth/radius', 'DELETE'] as const
}

export function getDeleteV4SystemConfigAuthRadiusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.auth.radius.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v4.system.config.auth.radius.delete>[0]
      options?: Parameters<typeof client.v4.system.config.auth.radius.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SystemConfigAuthRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.auth.radius.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SystemConfigAuthRadius<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.auth.radius.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.auth.radius.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v4.system.config.auth.radius.delete>[0]
          options?: Parameters<typeof client.v4.system.config.auth.radius.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4SystemConfigAuthRadiusMutationOptions<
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

export function getV4SystemConfigOauthClientsQueryKey(
  options?: Parameters<typeof client.v4.system.config.oauth.clients.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/system/config/oauth/clients', keyArgs] as const
}

export function getV4SystemConfigOauthClientsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.oauth.clients.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigOauthClientsQueryKey>
  >({
    queryKey: getV4SystemConfigOauthClientsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.oauth.clients.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigOauthClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigOauthClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.oauth.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SystemConfigOauthClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigOauthClients<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigOauthClientsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.oauth.clients.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SystemConfigOauthClientsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4SystemConfigOauthClientsMutationKey() {
  return ['v4', '/v4/system/config/oauth/clients', 'POST'] as const
}

export function getPostV4SystemConfigOauthClientsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.oauth.clients.post>[0]
      options?: Parameters<typeof client.v4.system.config.oauth.clients.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SystemConfigOauthClientsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.oauth.clients.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SystemConfigOauthClients<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.oauth.clients.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.oauth.clients.post>[0]
          options?: Parameters<typeof client.v4.system.config.oauth.clients.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SystemConfigOauthClientsMutationOptions<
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

export function getV4SystemConfigOauthClientsClientIdQueryKey(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
) {
  return ['v4', '/v4/system/config/oauth/clients/{client_id}', params] as const
}

export function getV4SystemConfigOauthClientsClientIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
  options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigOauthClientsClientIdQueryKey>
  >({
    queryKey: getV4SystemConfigOauthClientsClientIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.oauth
        .clients(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigOauthClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigOauthClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigOauthClientsClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigOauthClientsClientId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigOauthClientsClientIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigOauthClientsClientIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigOauthClientsClientIdMutationKey() {
  return ['v4', '/v4/system/config/oauth/clients/{client_id}', 'PUT'] as const
}

export function getPutV4SystemConfigOauthClientsClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.system.config.oauth.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigOauthClientsClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.oauth.clients(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigOauthClientsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigOauthClientsClientIdMutationOptions<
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

export function getDeleteV4SystemConfigOauthClientsClientIdMutationKey() {
  return ['v4', '/v4/system/config/oauth/clients/{client_id}', 'DELETE'] as const
}

export function getDeleteV4SystemConfigOauthClientsClientIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.system.config.oauth.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SystemConfigOauthClientsClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.oauth
        .clients(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SystemConfigOauthClientsClientId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.system.config.oauth.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.system.config.oauth.clients>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v4.system.config.oauth.clients>['delete']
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
  const mutationDefaults = getDeleteV4SystemConfigOauthClientsClientIdMutationOptions<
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

export function getV4SystemConfigPoliciesClassificationsQueryKey() {
  return ['v4', '/v4/system/config/policies/classifications'] as const
}

export function getV4SystemConfigPoliciesClassificationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.policies.classifications.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigPoliciesClassificationsQueryKey>
  >({
    queryKey: getV4SystemConfigPoliciesClassificationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.policies.classifications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigPoliciesClassifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesClassificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.policies.classifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigPoliciesClassificationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigPoliciesClassifications<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesClassificationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.policies.classifications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigPoliciesClassificationsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigPoliciesClassificationsMutationKey() {
  return ['v4', '/v4/system/config/policies/classifications', 'PUT'] as const
}

export function getPutV4SystemConfigPoliciesClassificationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.policies.classifications.put>[0]
      options?: Parameters<typeof client.v4.system.config.policies.classifications.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigPoliciesClassificationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.policies.classifications.put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigPoliciesClassifications<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.classifications.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.policies.classifications.put>[0]
          options?: Parameters<typeof client.v4.system.config.policies.classifications.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigPoliciesClassificationsMutationOptions<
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

export function getV4SystemConfigPoliciesGuestUsersQueryKey() {
  return ['v4', '/v4/system/config/policies/guest_users'] as const
}

export function getV4SystemConfigPoliciesGuestUsersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.policies.guest_users.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigPoliciesGuestUsersQueryKey>
  >({
    queryKey: getV4SystemConfigPoliciesGuestUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.policies.guest_users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigPoliciesGuestUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesGuestUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.policies.guest_users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigPoliciesGuestUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigPoliciesGuestUsers<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesGuestUsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.policies.guest_users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigPoliciesGuestUsersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigPoliciesGuestUsersMutationKey() {
  return ['v4', '/v4/system/config/policies/guest_users', 'PUT'] as const
}

export function getPutV4SystemConfigPoliciesGuestUsersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.policies.guest_users.put>[0]
      options?: Parameters<typeof client.v4.system.config.policies.guest_users.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigPoliciesGuestUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.policies.guest_users.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigPoliciesGuestUsers<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.guest_users.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.policies.guest_users.put>[0]
          options?: Parameters<typeof client.v4.system.config.policies.guest_users.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigPoliciesGuestUsersMutationOptions<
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

export function getV4SystemConfigPoliciesMfaQueryKey() {
  return ['v4', '/v4/system/config/policies/mfa'] as const
}

export function getV4SystemConfigPoliciesMfaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.policies.mfa.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigPoliciesMfaQueryKey>
  >({
    queryKey: getV4SystemConfigPoliciesMfaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.policies.mfa.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigPoliciesMfa<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesMfaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.policies.mfa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SystemConfigPoliciesMfaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigPoliciesMfa<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesMfaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.policies.mfa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SystemConfigPoliciesMfaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4SystemConfigPoliciesMfaMutationKey() {
  return ['v4', '/v4/system/config/policies/mfa', 'PUT'] as const
}

export function getPutV4SystemConfigPoliciesMfaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.policies.mfa.put>[0]
      options?: Parameters<typeof client.v4.system.config.policies.mfa.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigPoliciesMfaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.policies.mfa.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigPoliciesMfa<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.mfa.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.policies.mfa.put>[0]
          options?: Parameters<typeof client.v4.system.config.policies.mfa.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigPoliciesMfaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SystemConfigPoliciesPasswordsQueryKey() {
  return ['v4', '/v4/system/config/policies/passwords'] as const
}

export function getV4SystemConfigPoliciesPasswordsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.policies.passwords.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigPoliciesPasswordsQueryKey>
  >({
    queryKey: getV4SystemConfigPoliciesPasswordsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.policies.passwords.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigPoliciesPasswords<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesPasswordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.policies.passwords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigPoliciesPasswordsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigPoliciesPasswords<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesPasswordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.policies.passwords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigPoliciesPasswordsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigPoliciesPasswordsMutationKey() {
  return ['v4', '/v4/system/config/policies/passwords', 'PUT'] as const
}

export function getPutV4SystemConfigPoliciesPasswordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.policies.passwords.put>[0]
      options?: Parameters<typeof client.v4.system.config.policies.passwords.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigPoliciesPasswordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.policies.passwords.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigPoliciesPasswords<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.policies.passwords.put>[0]
          options?: Parameters<typeof client.v4.system.config.policies.passwords.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigPoliciesPasswordsMutationOptions<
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

export function getPostV4SystemConfigPoliciesPasswordsEnforceChangeMutationKey() {
  return ['v4', '/v4/system/config/policies/passwords/enforce_change', 'POST'] as const
}

export function getPostV4SystemConfigPoliciesPasswordsEnforceChangeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v4.system.config.policies.passwords.enforce_change.post>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.policies.passwords.enforce_change.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v4.system.config.policies.passwords.enforce_change.post>[0]
      options?: Parameters<typeof client.v4.system.config.policies.passwords.enforce_change.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SystemConfigPoliciesPasswordsEnforceChangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.policies.passwords.enforce_change.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SystemConfigPoliciesPasswordsEnforceChange<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v4.system.config.policies.passwords.enforce_change.post>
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
            ReturnType<typeof client.v4.system.config.policies.passwords.enforce_change.post>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            typeof client.v4.system.config.policies.passwords.enforce_change.post
          >[0]
          options?: Parameters<
            typeof client.v4.system.config.policies.passwords.enforce_change.post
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
  const mutationDefaults = getPostV4SystemConfigPoliciesPasswordsEnforceChangeMutationOptions<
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

export function getV4SystemConfigPoliciesPasswordsPasswordTypeQueryKey(
  params: Parameters<typeof client.v4.system.config.policies.passwords>[0],
) {
  return ['v4', '/v4/system/config/policies/passwords/{password_type}', params] as const
}

export function getV4SystemConfigPoliciesPasswordsPasswordTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.policies.passwords>[0],
  options?: Parameters<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigPoliciesPasswordsPasswordTypeQueryKey>
  >({
    queryKey: getV4SystemConfigPoliciesPasswordsPasswordTypeQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.policies
        .passwords(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigPoliciesPasswordsPasswordType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.policies.passwords>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesPasswordsPasswordTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigPoliciesPasswordsPasswordTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigPoliciesPasswordsPasswordType<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.policies.passwords>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigPoliciesPasswordsPasswordTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.policies.passwords>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigPoliciesPasswordsPasswordTypeQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4SystemConfigSettingsAuthQueryKey() {
  return ['v4', '/v4/system/config/settings/auth'] as const
}

export function getV4SystemConfigSettingsAuthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.settings.auth.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigSettingsAuthQueryKey>
  >({
    queryKey: getV4SystemConfigSettingsAuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.settings.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigSettingsAuth<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SystemConfigSettingsAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigSettingsAuth<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.auth.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsAuthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SystemConfigSettingsAuthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4SystemConfigSettingsAuthMutationKey() {
  return ['v4', '/v4/system/config/settings/auth', 'PUT'] as const
}

export function getPutV4SystemConfigSettingsAuthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.auth.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.settings.auth.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.auth.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigSettingsAuthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.settings.auth.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigSettingsAuth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.auth.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.auth.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.settings.auth.put>[0]
          options?: Parameters<typeof client.v4.system.config.settings.auth.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigSettingsAuthMutationOptions<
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

export function getV4SystemConfigSettingsDefaultsQueryKey() {
  return ['v4', '/v4/system/config/settings/defaults'] as const
}

export function getV4SystemConfigSettingsDefaultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.settings.defaults.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigSettingsDefaultsQueryKey>
  >({
    queryKey: getV4SystemConfigSettingsDefaultsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.settings.defaults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigSettingsDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsDefaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.defaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigSettingsDefaultsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigSettingsDefaults<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsDefaultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.defaults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigSettingsDefaultsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigSettingsDefaultsMutationKey() {
  return ['v4', '/v4/system/config/settings/defaults', 'PUT'] as const
}

export function getPutV4SystemConfigSettingsDefaultsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.settings.defaults.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.defaults.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigSettingsDefaultsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.settings.defaults.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigSettingsDefaults<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.defaults.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.settings.defaults.put>[0]
          options?: Parameters<typeof client.v4.system.config.settings.defaults.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigSettingsDefaultsMutationOptions<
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

export function getV4SystemConfigSettingsEventlogQueryKey() {
  return ['v4', '/v4/system/config/settings/eventlog'] as const
}

export function getV4SystemConfigSettingsEventlogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.settings.eventlog.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigSettingsEventlogQueryKey>
  >({
    queryKey: getV4SystemConfigSettingsEventlogQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.settings.eventlog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigSettingsEventlog<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsEventlogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.eventlog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigSettingsEventlogQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigSettingsEventlog<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsEventlogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.eventlog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigSettingsEventlogQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigSettingsEventlogMutationKey() {
  return ['v4', '/v4/system/config/settings/eventlog', 'PUT'] as const
}

export function getPutV4SystemConfigSettingsEventlogMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.settings.eventlog.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.eventlog.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigSettingsEventlogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.settings.eventlog.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigSettingsEventlog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.eventlog.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.settings.eventlog.put>[0]
          options?: Parameters<typeof client.v4.system.config.settings.eventlog.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigSettingsEventlogMutationOptions<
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

export function getV4SystemConfigSettingsGeneralQueryKey() {
  return ['v4', '/v4/system/config/settings/general'] as const
}

export function getV4SystemConfigSettingsGeneralQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.settings.general.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigSettingsGeneralQueryKey>
  >({
    queryKey: getV4SystemConfigSettingsGeneralQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.settings.general.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigSettingsGeneral<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsGeneralQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.general.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigSettingsGeneralQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigSettingsGeneral<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.general.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsGeneralQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.general.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigSettingsGeneralQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigSettingsGeneralMutationKey() {
  return ['v4', '/v4/system/config/settings/general', 'PUT'] as const
}

export function getPutV4SystemConfigSettingsGeneralMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.general.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.settings.general.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.general.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigSettingsGeneralMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.settings.general.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigSettingsGeneral<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.general.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.general.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.settings.general.put>[0]
          options?: Parameters<typeof client.v4.system.config.settings.general.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigSettingsGeneralMutationOptions<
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

export function getV4SystemConfigSettingsInfrastructureQueryKey() {
  return ['v4', '/v4/system/config/settings/infrastructure'] as const
}

export function getV4SystemConfigSettingsInfrastructureQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.settings.infrastructure.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigSettingsInfrastructureQueryKey>
  >({
    queryKey: getV4SystemConfigSettingsInfrastructureQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.settings.infrastructure.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigSettingsInfrastructure<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsInfrastructureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.infrastructure.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigSettingsInfrastructureQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigSettingsInfrastructure<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.infrastructure.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsInfrastructureQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.infrastructure.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigSettingsInfrastructureQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4SystemConfigSettingsSyslogQueryKey() {
  return ['v4', '/v4/system/config/settings/syslog'] as const
}

export function getV4SystemConfigSettingsSyslogQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.settings.syslog.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigSettingsSyslogQueryKey>
  >({
    queryKey: getV4SystemConfigSettingsSyslogQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.settings.syslog.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigSettingsSyslog<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsSyslogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.syslog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigSettingsSyslogQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigSettingsSyslog<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigSettingsSyslogQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.settings.syslog.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigSettingsSyslogQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4SystemConfigSettingsSyslogMutationKey() {
  return ['v4', '/v4/system/config/settings/syslog', 'PUT'] as const
}

export function getPutV4SystemConfigSettingsSyslogMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.settings.syslog.put>[0]
      options?: Parameters<typeof client.v4.system.config.settings.syslog.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigSettingsSyslogMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.settings.syslog.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigSettingsSyslog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.settings.syslog.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.settings.syslog.put>[0]
          options?: Parameters<typeof client.v4.system.config.settings.syslog.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigSettingsSyslogMutationOptions<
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

export function getV4SystemConfigStorageS3QueryKey() {
  return ['v4', '/v4/system/config/storage/s3'] as const
}

export function getV4SystemConfigStorageS3QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.storage.s3.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigStorageS3QueryKey>
  >({
    queryKey: getV4SystemConfigStorageS3QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.storage.s3.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigStorageS3<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigStorageS3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.storage.s3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4SystemConfigStorageS3QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigStorageS3<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.storage.s3.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigStorageS3QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.storage.s3.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4SystemConfigStorageS3QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4SystemConfigStorageS3MutationKey() {
  return ['v4', '/v4/system/config/storage/s3', 'PUT'] as const
}

export function getPutV4SystemConfigStorageS3MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.storage.s3.put>[0]
      options?: Parameters<typeof client.v4.system.config.storage.s3.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4SystemConfigStorageS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.storage.s3.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4SystemConfigStorageS3<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.storage.s3.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.storage.s3.put>[0]
          options?: Parameters<typeof client.v4.system.config.storage.s3.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4SystemConfigStorageS3MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4SystemConfigStorageS3MutationKey() {
  return ['v4', '/v4/system/config/storage/s3', 'POST'] as const
}

export function getPostV4SystemConfigStorageS3MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.storage.s3.post>[0]
      options?: Parameters<typeof client.v4.system.config.storage.s3.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SystemConfigStorageS3MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.storage.s3.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SystemConfigStorageS3<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.storage.s3.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.storage.s3.post>[0]
          options?: Parameters<typeof client.v4.system.config.storage.s3.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SystemConfigStorageS3MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4SystemConfigStorageS3TagsQueryKey() {
  return ['v4', '/v4/system/config/storage/s3/tags'] as const
}

export function getV4SystemConfigStorageS3TagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.system.config.storage.s3.tags.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigStorageS3TagsQueryKey>
  >({
    queryKey: getV4SystemConfigStorageS3TagsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.storage.s3.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigStorageS3Tags<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigStorageS3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.storage.s3.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigStorageS3TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigStorageS3Tags<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigStorageS3TagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.system.config.storage.s3.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigStorageS3TagsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4SystemConfigStorageS3TagsMutationKey() {
  return ['v4', '/v4/system/config/storage/s3/tags', 'POST'] as const
}

export function getPostV4SystemConfigStorageS3TagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[0]
      options?: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4SystemConfigStorageS3TagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.storage.s3.tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4SystemConfigStorageS3Tags<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.system.config.storage.s3.tags.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[0]
          options?: Parameters<typeof client.v4.system.config.storage.s3.tags.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4SystemConfigStorageS3TagsMutationOptions<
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

export function getV4SystemConfigStorageS3TagsIdQueryKey(
  params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0],
) {
  return ['v4', '/v4/system/config/storage/s3/tags/{id}', params] as const
}

export function getV4SystemConfigStorageS3TagsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0],
  options?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4SystemConfigStorageS3TagsIdQueryKey>
  >({
    queryKey: getV4SystemConfigStorageS3TagsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.system.config.storage.s3
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4SystemConfigStorageS3TagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigStorageS3TagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4SystemConfigStorageS3TagsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4SystemConfigStorageS3TagsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4SystemConfigStorageS3TagsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4SystemConfigStorageS3TagsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV4SystemConfigStorageS3TagsIdMutationKey() {
  return ['v4', '/v4/system/config/storage/s3/tags/{id}', 'DELETE'] as const
}

export function getDeleteV4SystemConfigStorageS3TagsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4SystemConfigStorageS3TagsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.system.config.storage.s3
        .tags(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4SystemConfigStorageS3TagsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.system.config.storage.s3.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']>[0]
          options?: Parameters<
            ReturnType<typeof client.v4.system.config.storage.s3.tags>['delete']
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
  const mutationDefaults = getDeleteV4SystemConfigStorageS3TagsIdMutationOptions<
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

export function getPutV4UploadsTokenMutationKey() {
  return ['v4', '/v4/uploads/{token}', 'PUT'] as const
}

export function getPutV4UploadsTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UploadsTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.uploads(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UploadsToken<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.uploads>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.uploads>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UploadsTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4UploadsTokenMutationKey() {
  return ['v4', '/v4/uploads/{token}', 'POST'] as const
}

export function getPostV4UploadsTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.uploads>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.uploads>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UploadsTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.uploads(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UploadsToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.uploads>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.uploads>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UploadsTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4UploadsTokenMutationKey() {
  return ['v4', '/v4/uploads/{token}', 'DELETE'] as const
}

export function getDeleteV4UploadsTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.uploads>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UploadsTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.uploads(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UploadsToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.uploads>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.uploads>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.uploads>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UploadsTokenMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UserAccountQueryKey(
  options?: Parameters<typeof client.v4.user.account.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/account', keyArgs] as const
}

export function getV4UserAccountQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.account.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserAccountQueryKey>
  >({
    queryKey: getV4UserAccountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.account.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserAccount<
  TData = Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserAccount<
  TData = Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.user.account.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserAccountQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4UserAccountMutationKey() {
  return ['v4', '/v4/user/account', 'PUT'] as const
}

export function getPutV4UserAccountMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.account.put>[0]
      options?: Parameters<typeof client.v4.user.account.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UserAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UserAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.user.account.put>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.account.put>[0]
          options?: Parameters<typeof client.v4.user.account.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UserAccountMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UserAccountAvatarQueryKey() {
  return ['v4', '/v4/user/account/avatar'] as const
}

export function getV4UserAccountAvatarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.account.avatar.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserAccountAvatarQueryKey>
  >({
    queryKey: getV4UserAccountAvatarQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.account.avatar.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserAccountAvatar<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountAvatarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.avatar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserAccountAvatarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserAccountAvatar<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.avatar.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountAvatarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.avatar.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserAccountAvatarQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4UserAccountAvatarMutationKey() {
  return ['v4', '/v4/user/account/avatar', 'POST'] as const
}

export function getPostV4UserAccountAvatarMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.avatar.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.account.avatar.post>[0]
      options?: Parameters<typeof client.v4.user.account.avatar.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserAccountAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.avatar.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UserAccountAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.avatar.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.account.avatar.post>[0]
          options?: Parameters<typeof client.v4.user.account.avatar.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UserAccountAvatarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4UserAccountAvatarMutationKey() {
  return ['v4', '/v4/user/account/avatar', 'DELETE'] as const
}

export function getDeleteV4UserAccountAvatarMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.avatar.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v4.user.account.avatar.delete>[0]
      options?: Parameters<typeof client.v4.user.account.avatar.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserAccountAvatarMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.avatar.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserAccountAvatar<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.avatar.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.avatar.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v4.user.account.avatar.delete>[0]
          options?: Parameters<typeof client.v4.user.account.avatar.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UserAccountAvatarMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UserAccountCustomerQueryKey() {
  return ['v4', '/v4/user/account/customer'] as const
}

export function getV4UserAccountCustomerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.customer.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.account.customer.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserAccountCustomerQueryKey>
  >({
    queryKey: getV4UserAccountCustomerQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.account.customer.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserAccountCustomer<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.customer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountCustomerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.customer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserAccountCustomerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserAccountCustomer<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.customer.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.customer.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountCustomerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.customer.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserAccountCustomerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4UserAccountCustomerMutationKey() {
  return ['v4', '/v4/user/account/customer', 'PUT'] as const
}

export function getPutV4UserAccountCustomerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.customer.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.customer.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.account.customer.put>[0]
      options?: Parameters<typeof client.v4.user.account.customer.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UserAccountCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.customer.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UserAccountCustomer<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.customer.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.customer.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.account.customer.put>[0]
          options?: Parameters<typeof client.v4.user.account.customer.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UserAccountCustomerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UserAccountCustomerKeypairQueryKey() {
  return ['v4', '/v4/user/account/customer/keypair'] as const
}

export function getV4UserAccountCustomerKeypairQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.user.account.customer.keypair.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserAccountCustomerKeypairQueryKey>
  >({
    queryKey: getV4UserAccountCustomerKeypairQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.account.customer.keypair.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserAccountCustomerKeypair<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountCustomerKeypairQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.customer.keypair.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4UserAccountCustomerKeypairQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4UserAccountCustomerKeypair<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.customer.keypair.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountCustomerKeypairQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.customer.keypair.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4UserAccountCustomerKeypairQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4UserAccountKeypairQueryKey(
  options?: Parameters<typeof client.v4.user.account.keypair.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/account/keypair', keyArgs] as const
}

export function getV4UserAccountKeypairQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.account.keypair.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserAccountKeypairQueryKey>
  >({
    queryKey: getV4UserAccountKeypairQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.account.keypair.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserAccountKeypair<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountKeypairQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.keypair.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserAccountKeypairQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserAccountKeypair<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.keypair.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountKeypairQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.keypair.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserAccountKeypairQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4UserAccountKeypairMutationKey() {
  return ['v4', '/v4/user/account/keypair', 'POST'] as const
}

export function getPostV4UserAccountKeypairMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypair.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypair.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.account.keypair.post>[0]
      options?: Parameters<typeof client.v4.user.account.keypair.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserAccountKeypairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.keypair.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UserAccountKeypair<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypair.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.keypair.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.account.keypair.post>[0]
          options?: Parameters<typeof client.v4.user.account.keypair.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UserAccountKeypairMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4UserAccountKeypairMutationKey() {
  return ['v4', '/v4/user/account/keypair', 'DELETE'] as const
}

export function getDeleteV4UserAccountKeypairMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.account.keypair.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypair.delete>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.v4.user.account.keypair.delete>[0]
      options?: Parameters<typeof client.v4.user.account.keypair.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserAccountKeypairMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.keypair.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserAccountKeypair<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.account.keypair.delete>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.keypair.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v4.user.account.keypair.delete>[0]
          options?: Parameters<typeof client.v4.user.account.keypair.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UserAccountKeypairMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UserAccountKeypairsQueryKey() {
  return ['v4', '/v4/user/account/keypairs'] as const
}

export function getV4UserAccountKeypairsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.account.keypairs.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserAccountKeypairsQueryKey>
  >({
    queryKey: getV4UserAccountKeypairsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.account.keypairs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserAccountKeypairs<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountKeypairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.keypairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserAccountKeypairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserAccountKeypairs<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.keypairs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountKeypairsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.keypairs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserAccountKeypairsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4UserAccountKeypairsMutationKey() {
  return ['v4', '/v4/user/account/keypairs', 'POST'] as const
}

export function getPostV4UserAccountKeypairsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypairs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.keypairs.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.account.keypairs.post>[0]
      options?: Parameters<typeof client.v4.user.account.keypairs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserAccountKeypairsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.keypairs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UserAccountKeypairs<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.keypairs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.keypairs.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.account.keypairs.post>[0]
          options?: Parameters<typeof client.v4.user.account.keypairs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UserAccountKeypairsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UserAccountMfaQueryKey() {
  return ['v4', '/v4/user/account/mfa'] as const
}

export function getV4UserAccountMfaQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.account.mfa.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserAccountMfaQueryKey>
  >({
    queryKey: getV4UserAccountMfaQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.account.mfa.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserAccountMfa<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountMfaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.mfa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserAccountMfaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserAccountMfa<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.mfa.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountMfaQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.mfa.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserAccountMfaQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV4UserAccountMfaMutationKey() {
  return ['v4', '/v4/user/account/mfa', 'DELETE'] as const
}

export function getDeleteV4UserAccountMfaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.user.account.mfa.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v4.user.account.mfa.delete>[0]
      options: Parameters<typeof client.v4.user.account.mfa.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserAccountMfaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.mfa.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserAccountMfa<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.mfa.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.v4.user.account.mfa.delete>[0]
          options: Parameters<typeof client.v4.user.account.mfa.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UserAccountMfaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UserAccountMfaTotpQueryKey() {
  return ['v4', '/v4/user/account/mfa/totp'] as const
}

export function getV4UserAccountMfaTotpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.account.mfa.totp.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserAccountMfaTotpQueryKey>
  >({
    queryKey: getV4UserAccountMfaTotpQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.account.mfa.totp.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserAccountMfaTotp<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountMfaTotpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.mfa.totp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserAccountMfaTotpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserAccountMfaTotp<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserAccountMfaTotpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.account.mfa.totp.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserAccountMfaTotpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4UserAccountMfaTotpMutationKey() {
  return ['v4', '/v4/user/account/mfa/totp', 'POST'] as const
}

export function getPostV4UserAccountMfaTotpMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.account.mfa.totp.post>[0]
      options?: Parameters<typeof client.v4.user.account.mfa.totp.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserAccountMfaTotpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.mfa.totp.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UserAccountMfaTotp<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.mfa.totp.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.account.mfa.totp.post>[0]
          options?: Parameters<typeof client.v4.user.account.mfa.totp.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UserAccountMfaTotpMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4UserAccountMfaTotpIdMutationKey() {
  return ['v4', '/v4/user/account/mfa/totp/{id}', 'DELETE'] as const
}

export function getDeleteV4UserAccountMfaTotpIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.account.mfa.totp>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[0]
      options: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserAccountMfaTotpIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.mfa.totp(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserAccountMfaTotpId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.account.mfa.totp>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[0]
          options: Parameters<ReturnType<typeof client.v4.user.account.mfa.totp>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UserAccountMfaTotpIdMutationOptions<TError, TOnMutateResult>(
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

export function getPutV4UserAccountPasswordMutationKey() {
  return ['v4', '/v4/user/account/password', 'PUT'] as const
}

export function getPutV4UserAccountPasswordMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.account.password.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.account.password.put>[0]
      options?: Parameters<typeof client.v4.user.account.password.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UserAccountPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.account.password.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UserAccountPassword<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.account.password.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.account.password.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.account.password.put>[0]
          options?: Parameters<typeof client.v4.user.account.password.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UserAccountPasswordMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4UserLogoutMutationKey() {
  return ['v4', '/v4/user/logout', 'POST'] as const
}

export function getPostV4UserLogoutMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.user.logout.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v4.user.logout.post>[0]
      options?: Parameters<typeof client.v4.user.logout.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserLogoutMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.logout.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UserLogout<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.logout.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.user.logout.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.v4.user.logout.post>[0]
          options?: Parameters<typeof client.v4.user.logout.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UserLogoutMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UserNotificationsConfigQueryKey() {
  return ['v4', '/v4/user/notifications/config'] as const
}

export function getV4UserNotificationsConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.user.notifications.config.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserNotificationsConfigQueryKey>
  >({
    queryKey: getV4UserNotificationsConfigQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.notifications.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserNotificationsConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserNotificationsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.notifications.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserNotificationsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserNotificationsConfig<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.notifications.config.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserNotificationsConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.notifications.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserNotificationsConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4UserNotificationsConfigIdMutationKey() {
  return ['v4', '/v4/user/notifications/config/{id}', 'PUT'] as const
}

export function getPutV4UserNotificationsConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.notifications.config>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.notifications.config>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.notifications.config>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UserNotificationsConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.notifications.config(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UserNotificationsConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.notifications.config>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.notifications.config>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.user.notifications.config>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.user.notifications.config>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UserNotificationsConfigIdMutationOptions<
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

export function getV4UserOauthApprovalsQueryKey(
  options?: Parameters<typeof client.v4.user.oauth.approvals.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/oauth/approvals', keyArgs] as const
}

export function getV4UserOauthApprovalsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.oauth.approvals.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserOauthApprovalsQueryKey>
  >({
    queryKey: getV4UserOauthApprovalsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.oauth.approvals.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserOauthApprovals<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserOauthApprovalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.oauth.approvals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserOauthApprovalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserOauthApprovals<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.oauth.approvals.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserOauthApprovalsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.oauth.approvals.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserOauthApprovalsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV4UserOauthApprovalsClientIdMutationKey() {
  return ['v4', '/v4/user/oauth/approvals/{client_id}', 'DELETE'] as const
}

export function getDeleteV4UserOauthApprovalsClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.oauth.approvals>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserOauthApprovalsClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.oauth.approvals(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserOauthApprovalsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.oauth.approvals>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.user.oauth.approvals>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UserOauthApprovalsClientIdMutationOptions<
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

export function getV4UserOauthAuthorizationsQueryKey(
  options?: Parameters<typeof client.v4.user.oauth.authorizations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/oauth/authorizations', keyArgs] as const
}

export function getV4UserOauthAuthorizationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.user.oauth.authorizations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserOauthAuthorizationsQueryKey>
  >({
    queryKey: getV4UserOauthAuthorizationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.oauth.authorizations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserOauthAuthorizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserOauthAuthorizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.oauth.authorizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserOauthAuthorizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserOauthAuthorizations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.oauth.authorizations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserOauthAuthorizationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.oauth.authorizations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserOauthAuthorizationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV4UserOauthAuthorizationsClientIdMutationKey() {
  return ['v4', '/v4/user/oauth/authorizations/{client_id}', 'DELETE'] as const
}

export function getDeleteV4UserOauthAuthorizationsClientIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.oauth.authorizations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserOauthAuthorizationsClientIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.oauth
        .authorizations(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserOauthAuthorizationsClientId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.oauth.authorizations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UserOauthAuthorizationsClientIdMutationOptions<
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

export function getDeleteV4UserOauthAuthorizationsClientIdAuthorizationIdMutationKey() {
  return ['v4', '/v4/user/oauth/authorizations/{client_id}/{authorization_id}', 'DELETE'] as const
}

export function getDeleteV4UserOauthAuthorizationsClientIdAuthorizationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.oauth.authorizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserOauthAuthorizationsClientIdAuthorizationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.oauth
        .authorizations(params)(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserOauthAuthorizationsClientIdAuthorizationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.oauth.authorizations>[0],
  params2: Parameters<ReturnType<typeof client.v4.user.oauth.authorizations>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v4.user.oauth.authorizations>>['delete']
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
  const mutationDefaults = getDeleteV4UserOauthAuthorizationsClientIdAuthorizationIdMutationOptions<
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

export function getV4UserPingQueryKey() {
  return ['v4', '/v4/user/ping'] as const
}

export function getV4UserPingQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.ping.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.ping.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserPingQueryKey>
  >({
    queryKey: getV4UserPingQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.ping.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserPing<
  TData = Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserPing<
  TData = Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.ping.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.user.ping.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserPingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.ping.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserPingQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4UserProfileAttributesQueryKey(
  options?: Parameters<typeof client.v4.user.profileAttributes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/profileAttributes', keyArgs] as const
}

export function getV4UserProfileAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.user.profileAttributes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserProfileAttributesQueryKey>
  >({
    queryKey: getV4UserProfileAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.profileAttributes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserProfileAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserProfileAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.profileAttributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserProfileAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserProfileAttributes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.profileAttributes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserProfileAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.profileAttributes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserProfileAttributesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4UserProfileAttributesMutationKey() {
  return ['v4', '/v4/user/profileAttributes', 'PUT'] as const
}

export function getPutV4UserProfileAttributesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.profileAttributes.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.profileAttributes.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.profileAttributes.put>[0]
      options?: Parameters<typeof client.v4.user.profileAttributes.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UserProfileAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.profileAttributes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UserProfileAttributes<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.user.profileAttributes.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.profileAttributes.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.profileAttributes.put>[0]
          options?: Parameters<typeof client.v4.user.profileAttributes.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UserProfileAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4UserProfileAttributesMutationKey() {
  return ['v4', '/v4/user/profileAttributes', 'POST'] as const
}

export function getPostV4UserProfileAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.profileAttributes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.profileAttributes.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.profileAttributes.post>[0]
      options?: Parameters<typeof client.v4.user.profileAttributes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserProfileAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.profileAttributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UserProfileAttributes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.profileAttributes.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.profileAttributes.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.profileAttributes.post>[0]
          options?: Parameters<typeof client.v4.user.profileAttributes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UserProfileAttributesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4UserProfileAttributesKeyMutationKey() {
  return ['v4', '/v4/user/profileAttributes/{key}', 'DELETE'] as const
}

export function getDeleteV4UserProfileAttributesKeyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.profileAttributes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.profileAttributes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.profileAttributes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserProfileAttributesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.profileAttributes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserProfileAttributesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.profileAttributes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.profileAttributes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.user.profileAttributes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.user.profileAttributes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UserProfileAttributesKeyMutationOptions<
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

export function getV4UserSubscriptionsDownloadSharesQueryKey(
  options?: Parameters<typeof client.v4.user.subscriptions.download_shares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/subscriptions/download_shares', keyArgs] as const
}

export function getV4UserSubscriptionsDownloadSharesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.user.subscriptions.download_shares.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserSubscriptionsDownloadSharesQueryKey>
  >({
    queryKey: getV4UserSubscriptionsDownloadSharesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.subscriptions.download_shares.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserSubscriptionsDownloadShares<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserSubscriptionsDownloadSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.subscriptions.download_shares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4UserSubscriptionsDownloadSharesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4UserSubscriptionsDownloadShares<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserSubscriptionsDownloadSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.subscriptions.download_shares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4UserSubscriptionsDownloadSharesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4UserSubscriptionsDownloadSharesMutationKey() {
  return ['v4', '/v4/user/subscriptions/download_shares', 'PUT'] as const
}

export function getPutV4UserSubscriptionsDownloadSharesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[0]
      options?: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UserSubscriptionsDownloadSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.subscriptions.download_shares.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UserSubscriptionsDownloadShares<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.subscriptions.download_shares.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[0]
          options?: Parameters<typeof client.v4.user.subscriptions.download_shares.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UserSubscriptionsDownloadSharesMutationOptions<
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

export function getPostV4UserSubscriptionsDownloadSharesShareIdMutationKey() {
  return ['v4', '/v4/user/subscriptions/download_shares/{share_id}', 'POST'] as const
}

export function getPostV4UserSubscriptionsDownloadSharesShareIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.subscriptions.download_shares>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserSubscriptionsDownloadSharesShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.subscriptions
        .download_shares(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UserSubscriptionsDownloadSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.subscriptions.download_shares>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v4.user.subscriptions.download_shares>['post']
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
  const mutationDefaults = getPostV4UserSubscriptionsDownloadSharesShareIdMutationOptions<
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

export function getDeleteV4UserSubscriptionsDownloadSharesShareIdMutationKey() {
  return ['v4', '/v4/user/subscriptions/download_shares/{share_id}', 'DELETE'] as const
}

export function getDeleteV4UserSubscriptionsDownloadSharesShareIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.subscriptions.download_shares>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserSubscriptionsDownloadSharesShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.subscriptions
        .download_shares(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserSubscriptionsDownloadSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.subscriptions.download_shares>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v4.user.subscriptions.download_shares>['delete']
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
  const mutationDefaults = getDeleteV4UserSubscriptionsDownloadSharesShareIdMutationOptions<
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

export function getV4UserSubscriptionsNodesQueryKey(
  options?: Parameters<typeof client.v4.user.subscriptions.nodes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/subscriptions/nodes', keyArgs] as const
}

export function getV4UserSubscriptionsNodesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.user.subscriptions.nodes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserSubscriptionsNodesQueryKey>
  >({
    queryKey: getV4UserSubscriptionsNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.subscriptions.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserSubscriptionsNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserSubscriptionsNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.subscriptions.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UserSubscriptionsNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UserSubscriptionsNodes<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserSubscriptionsNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.subscriptions.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UserSubscriptionsNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4UserSubscriptionsNodesMutationKey() {
  return ['v4', '/v4/user/subscriptions/nodes', 'PUT'] as const
}

export function getPutV4UserSubscriptionsNodesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.subscriptions.nodes.put>[0]
      options?: Parameters<typeof client.v4.user.subscriptions.nodes.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UserSubscriptionsNodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.subscriptions.nodes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UserSubscriptionsNodes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.subscriptions.nodes.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.subscriptions.nodes.put>[0]
          options?: Parameters<typeof client.v4.user.subscriptions.nodes.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UserSubscriptionsNodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4UserSubscriptionsNodesNodeIdMutationKey() {
  return ['v4', '/v4/user/subscriptions/nodes/{node_id}', 'POST'] as const
}

export function getPostV4UserSubscriptionsNodesNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.subscriptions.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserSubscriptionsNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.subscriptions.nodes(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UserSubscriptionsNodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.subscriptions.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UserSubscriptionsNodesNodeIdMutationOptions<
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

export function getDeleteV4UserSubscriptionsNodesNodeIdMutationKey() {
  return ['v4', '/v4/user/subscriptions/nodes/{node_id}', 'DELETE'] as const
}

export function getDeleteV4UserSubscriptionsNodesNodeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.subscriptions.nodes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserSubscriptionsNodesNodeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.subscriptions.nodes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserSubscriptionsNodesNodeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.subscriptions.nodes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.nodes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UserSubscriptionsNodesNodeIdMutationOptions<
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

export function getV4UserSubscriptionsUploadSharesQueryKey(
  options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/user/subscriptions/upload_shares', keyArgs] as const
}

export function getV4UserSubscriptionsUploadSharesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UserSubscriptionsUploadSharesQueryKey>
  >({
    queryKey: getV4UserSubscriptionsUploadSharesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.user.subscriptions.upload_shares.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4UserSubscriptionsUploadShares<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserSubscriptionsUploadSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4UserSubscriptionsUploadSharesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4UserSubscriptionsUploadShares<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UserSubscriptionsUploadSharesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4UserSubscriptionsUploadSharesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4UserSubscriptionsUploadSharesMutationKey() {
  return ['v4', '/v4/user/subscriptions/upload_shares', 'PUT'] as const
}

export function getPutV4UserSubscriptionsUploadSharesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[0]
      options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UserSubscriptionsUploadSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.subscriptions.upload_shares.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UserSubscriptionsUploadShares<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v4.user.subscriptions.upload_shares.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[0]
          options?: Parameters<typeof client.v4.user.subscriptions.upload_shares.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UserSubscriptionsUploadSharesMutationOptions<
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

export function getPostV4UserSubscriptionsUploadSharesShareIdMutationKey() {
  return ['v4', '/v4/user/subscriptions/upload_shares/{share_id}', 'POST'] as const
}

export function getPostV4UserSubscriptionsUploadSharesShareIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.subscriptions.upload_shares>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UserSubscriptionsUploadSharesShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.subscriptions
        .upload_shares(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UserSubscriptionsUploadSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.subscriptions.upload_shares>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v4.user.subscriptions.upload_shares>['post']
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
  const mutationDefaults = getPostV4UserSubscriptionsUploadSharesShareIdMutationOptions<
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

export function getDeleteV4UserSubscriptionsUploadSharesShareIdMutationKey() {
  return ['v4', '/v4/user/subscriptions/upload_shares/{share_id}', 'DELETE'] as const
}

export function getDeleteV4UserSubscriptionsUploadSharesShareIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.user.subscriptions.upload_shares>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']>[0]
      options?: Parameters<
        ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UserSubscriptionsUploadSharesShareIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.user.subscriptions
        .upload_shares(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UserSubscriptionsUploadSharesShareId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.user.subscriptions.upload_shares>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.v4.user.subscriptions.upload_shares>['delete']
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
  const mutationDefaults = getDeleteV4UserSubscriptionsUploadSharesShareIdMutationOptions<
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

export function getV4UsersQueryKey(options?: Parameters<typeof client.v4.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users', keyArgs] as const
}

export function getV4UsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.users.get>>['error'], null>,
>(options?: Parameters<typeof client.v4.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV4UsersQueryKey>
  >({
    queryKey: getV4UsersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV4Users<
  TData = Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4Users<
  TData = Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v4.users.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UsersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV4UsersMutationKey() {
  return ['v4', '/v4/users', 'POST'] as const
}

export function getPostV4UsersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.users.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.users.post>[0]
      options?: Parameters<typeof client.v4.users.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.users.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Users<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.users.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v4.users.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v4.users.post>[0]
          options?: Parameters<typeof client.v4.users.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UsersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UsersUserIdQueryKey(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users/{user_id}', params, keyArgs] as const
}

export function getV4UsersUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UsersUserIdQueryKey>
  >({
    queryKey: getV4UsersUserIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .users(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UsersUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UsersUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV4UsersUserIdMutationKey() {
  return ['v4', '/v4/users/{user_id}', 'PUT'] as const
}

export function getPutV4UsersUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.users>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.users>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.users(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.users>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.users>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.users>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV4UsersUserIdMutationKey() {
  return ['v4', '/v4/users/{user_id}', 'DELETE'] as const
}

export function getDeleteV4UsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.users>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v4.users>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.users(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.users>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v4.users>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV4UsersUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4UsersUserIdGroupsQueryKey(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users/{user_id}/groups', params, keyArgs] as const
}

export function getV4UsersUserIdGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['groups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UsersUserIdGroupsQueryKey>
  >({
    queryKey: getV4UsersUserIdGroupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .users(params)
        .groups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4UsersUserIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4UsersUserIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4UsersUserIdGroups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['groups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['groups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4UsersUserIdGroupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV4UsersUserIdLastAdminRoomsQueryKey(
  params: Parameters<typeof client.v4.users>[0],
) {
  return ['v4', '/v4/users/{user_id}/last_admin_rooms', params] as const
}

export function getV4UsersUserIdLastAdminRoomsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UsersUserIdLastAdminRoomsQueryKey>
  >({
    queryKey: getV4UsersUserIdLastAdminRoomsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .users(params)
        .last_admin_rooms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4UsersUserIdLastAdminRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdLastAdminRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4UsersUserIdLastAdminRoomsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4UsersUserIdLastAdminRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdLastAdminRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['last_admin_rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4UsersUserIdLastAdminRoomsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV4UsersUserIdMfaEmergencyCodeMutationKey() {
  return ['v4', '/v4/users/{user_id}/mfa/emergency_code', 'POST'] as const
}

export function getPostV4UsersUserIdMfaEmergencyCodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UsersUserIdMfaEmergencyCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.users(params).mfa.emergency_code.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UsersUserIdMfaEmergencyCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v4.users>['mfa']['emergency_code']['post']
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
  const mutationDefaults = getPostV4UsersUserIdMfaEmergencyCodeMutationOptions<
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

export function getV4UsersUserIdRolesQueryKey(params: Parameters<typeof client.v4.users>[0]) {
  return ['v4', '/v4/users/{user_id}/roles', params] as const
}

export function getV4UsersUserIdRolesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['roles']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UsersUserIdRolesQueryKey>
  >({
    queryKey: getV4UsersUserIdRolesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .users(params)
        .roles.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4UsersUserIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UsersUserIdRolesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UsersUserIdRoles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['roles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['roles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UsersUserIdRolesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4UsersUserIdRoomsQueryKey(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['rooms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users/{user_id}/rooms', params, keyArgs] as const
}

export function getV4UsersUserIdRoomsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['rooms']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UsersUserIdRoomsQueryKey>
  >({
    queryKey: getV4UsersUserIdRoomsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .users(params)
        .rooms.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4UsersUserIdRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV4UsersUserIdRoomsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV4UsersUserIdRooms<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['rooms']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdRoomsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['rooms']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV4UsersUserIdRoomsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV4UsersUserIdUserAttributesQueryKey(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/users/{user_id}/userAttributes', params, keyArgs] as const
}

export function getV4UsersUserIdUserAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV4UsersUserIdUserAttributesQueryKey>
  >({
    queryKey: getV4UsersUserIdUserAttributesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v4
        .users(params)
        .userAttributes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV4UsersUserIdUserAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdUserAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV4UsersUserIdUserAttributesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV4UsersUserIdUserAttributes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV4UsersUserIdUserAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV4UsersUserIdUserAttributesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV4UsersUserIdUserAttributesMutationKey() {
  return ['v4', '/v4/users/{user_id}/userAttributes', 'PUT'] as const
}

export function getPutV4UsersUserIdUserAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[0]
      options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV4UsersUserIdUserAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.users(params).userAttributes.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV4UsersUserIdUserAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[0]
          options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV4UsersUserIdUserAttributesMutationOptions<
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

export function getPostV4UsersUserIdUserAttributesMutationKey() {
  return ['v4', '/v4/users/{user_id}/userAttributes', 'POST'] as const
}

export function getPostV4UsersUserIdUserAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v4.users>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4UsersUserIdUserAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.users(params).userAttributes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4UsersUserIdUserAttributes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.users>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v4.users>['userAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV4UsersUserIdUserAttributesMutationOptions<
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

export function getDeleteV4UsersUserIdUserAttributesKeyMutationKey() {
  return ['v4', '/v4/users/{user_id}/userAttributes/{key}', 'DELETE'] as const
}

export function getDeleteV4UsersUserIdUserAttributesKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.users>['userAttributes']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV4UsersUserIdUserAttributesKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4
        .users(params)
        .userAttributes(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV4UsersUserIdUserAttributesKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v4.users>[0],
  params2: Parameters<ReturnType<typeof client.v4.users>['userAttributes']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v4.users>['userAttributes']>['delete']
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
  const mutationDefaults = getDeleteV4UsersUserIdUserAttributesKeyMutationOptions<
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
