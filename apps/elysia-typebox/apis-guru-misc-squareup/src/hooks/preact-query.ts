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

export function getMobileKey() {
  return ['mobile'] as const
}

export function getOauth2Key() {
  return ['oauth2'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostMobileAuthorizationCodeMutationKey() {
  return ['mobile', '/mobile/authorization-code', 'POST'] as const
}

export function getPostMobileAuthorizationCodeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.mobile)['authorization-code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.mobile)['authorization-code']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.mobile)['authorization-code']['post']>[0]
      options?: Parameters<(typeof client.mobile)['authorization-code']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostMobileAuthorizationCodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.mobile['authorization-code'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostMobileAuthorizationCode<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.mobile)['authorization-code']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.mobile)['authorization-code']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.mobile)['authorization-code']['post']>[0]
          options?: Parameters<(typeof client.mobile)['authorization-code']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostMobileAuthorizationCodeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth2ClientsClientIdAccessTokenRenewMutationKey() {
  return ['oauth2', '/oauth2/clients/{client_id}/access-token/renew', 'POST'] as const
}

export function getPostOauth2ClientsClientIdAccessTokenRenewMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.oauth2.clients>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2ClientsClientIdAccessTokenRenewMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2
        .clients(params)
        ['access-token'].renew.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2ClientsClientIdAccessTokenRenew<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.oauth2.clients>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.oauth2.clients>['access-token']['renew']['post']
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
  const mutationDefaults = getPostOauth2ClientsClientIdAccessTokenRenewMutationOptions<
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

export function getPostOauth2RevokeMutationKey() {
  return ['oauth2', '/oauth2/revoke', 'POST'] as const
}

export function getPostOauth2RevokeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.revoke.post>[0]
      options?: Parameters<typeof client.oauth2.revoke.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2RevokeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.revoke.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2Revoke<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.revoke.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.revoke.post>[0]
          options?: Parameters<typeof client.oauth2.revoke.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2RevokeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOauth2TokenMutationKey() {
  return ['oauth2', '/oauth2/token', 'POST'] as const
}

export function getPostOauth2TokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.oauth2.token.post>[0]
      options?: Parameters<typeof client.oauth2.token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOauth2TokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.oauth2.token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOauth2Token<
  TError = Exclude<Awaited<ReturnType<typeof client.oauth2.token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.oauth2.token.post>[0]
          options?: Parameters<typeof client.oauth2.token.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOauth2TokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MeEmployeesQueryKey(
  options?: Parameters<typeof client.v1.me.employees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/me/employees', keyArgs] as const
}

export function getV1MeEmployeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.employees.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.me.employees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1MeEmployeesQueryKey>
  >({
    queryKey: getV1MeEmployeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.me.employees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1MeEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MeEmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1MeEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MeEmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1MeEmployeesMutationKey() {
  return ['v1', '/v1/me/employees', 'POST'] as const
}

export function getPostV1MeEmployeesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.me.employees.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.me.employees.post>[0]
      options?: Parameters<typeof client.v1.me.employees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MeEmployeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.me.employees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MeEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.employees.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.me.employees.post>[0]
          options?: Parameters<typeof client.v1.me.employees.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MeEmployeesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MeEmployeesEmployeeIdQueryKey(
  params: Parameters<typeof client.v1.me.employees>[0],
) {
  return ['v1', '/v1/me/employees/{employee_id}', params] as const
}

export function getV1MeEmployeesEmployeeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.employees>[0],
  options?: Parameters<ReturnType<typeof client.v1.me.employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MeEmployeesEmployeeIdQueryKey>
  >({
    queryKey: getV1MeEmployeesEmployeeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.me
        .employees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MeEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeEmployeesEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.me.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1MeEmployeesEmployeeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1MeEmployeesEmployeeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeEmployeesEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.me.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1MeEmployeesEmployeeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1MeEmployeesEmployeeIdMutationKey() {
  return ['v1', '/v1/me/employees/{employee_id}', 'PUT'] as const
}

export function getPutV1MeEmployeesEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.me.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MeEmployeesEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.me.employees(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MeEmployeesEmployeeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.me.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.me.employees>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1MeEmployeesEmployeeIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1MeRolesQueryKey(options?: Parameters<typeof client.v1.me.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/me/roles', keyArgs] as const
}

export function getV1MeRolesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.roles.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.me.roles.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1MeRolesQueryKey>
  >({
    queryKey: getV1MeRolesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.me.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1MeRoles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MeRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1MeRoles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeRolesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MeRolesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1MeRolesMutationKey() {
  return ['v1', '/v1/me/roles', 'POST'] as const
}

export function getPostV1MeRolesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.me.roles.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.me.roles.post>[0]
      options?: Parameters<typeof client.v1.me.roles.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1MeRolesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.me.roles.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1MeRoles<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.roles.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.me.roles.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.me.roles.post>[0]
          options?: Parameters<typeof client.v1.me.roles.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1MeRolesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1MeRolesRoleIdQueryKey(params: Parameters<typeof client.v1.me.roles>[0]) {
  return ['v1', '/v1/me/roles/{role_id}', params] as const
}

export function getV1MeRolesRoleIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.roles>[0],
  options?: Parameters<ReturnType<typeof client.v1.me.roles>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1MeRolesRoleIdQueryKey>
  >({
    queryKey: getV1MeRolesRoleIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.me
        .roles(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1MeRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.roles>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.me.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1MeRolesRoleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1MeRolesRoleId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.me.roles>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1MeRolesRoleIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.me.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1MeRolesRoleIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1MeRolesRoleIdMutationKey() {
  return ['v1', '/v1/me/roles/{role_id}', 'PUT'] as const
}

export function getPutV1MeRolesRoleIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.me.roles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1MeRolesRoleIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.me.roles(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1MeRolesRoleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.me.roles>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.me.roles>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1MeRolesRoleIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LocationIdOrdersQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/orders', params, keyArgs] as const
}

export function getV1LocationIdOrdersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationIdOrdersQueryKey>
  >({
    queryKey: getV1LocationIdOrdersQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1LocationIdOrdersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1LocationIdOrders<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdOrdersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1LocationIdOrdersQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1LocationIdOrdersOrderIdQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
) {
  return ['v1', '/v1/{location_id}/orders/{order_id}', params, params2] as const
}

export function getV1LocationIdOrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationIdOrdersOrderIdQueryKey>
  >({
    queryKey: getV1LocationIdOrdersOrderIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .orders(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationIdOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LocationIdOrdersOrderIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LocationIdOrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdOrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LocationIdOrdersOrderIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV1LocationIdOrdersOrderIdMutationKey() {
  return ['v1', '/v1/{location_id}/orders/{order_id}', 'PUT'] as const
}

export function getPutV1LocationIdOrdersOrderIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1LocationIdOrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).orders(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1LocationIdOrdersOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['orders']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1LocationIdOrdersOrderIdMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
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

export function getV1LocationIdPaymentsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/payments', params, keyArgs] as const
}

export function getV1LocationIdPaymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['payments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationIdPaymentsQueryKey>
  >({
    queryKey: getV1LocationIdPaymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LocationIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LocationIdPayments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdPaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['payments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LocationIdPaymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LocationIdPaymentsPaymentIdQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['payments']>[0],
) {
  return ['v1', '/v1/{location_id}/payments/{payment_id}', params, params2] as const
}

export function getV1LocationIdPaymentsPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['payments']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationIdPaymentsPaymentIdQueryKey>
  >({
    queryKey: getV1LocationIdPaymentsPaymentIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .payments(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationIdPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['payments']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdPaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LocationIdPaymentsPaymentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LocationIdPaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['payments']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdPaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LocationIdPaymentsPaymentIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LocationIdRefundsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/refunds', params, keyArgs] as const
}

export function getV1LocationIdRefundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['refunds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationIdRefundsQueryKey>
  >({
    queryKey: getV1LocationIdRefundsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .refunds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdRefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LocationIdRefundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LocationIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdRefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LocationIdRefundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1LocationIdRefundsMutationKey() {
  return ['v1', '/v1/{location_id}/refunds', 'POST'] as const
}

export function getPostV1LocationIdRefundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LocationIdRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1LocationIdRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['refunds']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1LocationIdRefundsMutationOptions<TError, TOnMutateResult>(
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

export function getV1LocationIdSettlementsQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['settlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/settlements', params, keyArgs] as const
}

export function getV1LocationIdSettlementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['settlements']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationIdSettlementsQueryKey>
  >({
    queryKey: getV1LocationIdSettlementsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .settlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationIdSettlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdSettlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['settlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LocationIdSettlementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LocationIdSettlements<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdSettlementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['settlements']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LocationIdSettlementsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1LocationIdSettlementsSettlementIdQueryKey(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['settlements']>[0],
) {
  return ['v1', '/v1/{location_id}/settlements/{settlement_id}', params, params2] as const
}

export function getV1LocationIdSettlementsSettlementIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['settlements']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1LocationIdSettlementsSettlementIdQueryKey>
  >({
    queryKey: getV1LocationIdSettlementsSettlementIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .settlements(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1LocationIdSettlementsSettlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['settlements']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdSettlementsSettlementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1LocationIdSettlementsSettlementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1LocationIdSettlementsSettlementId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  params2: Parameters<ReturnType<typeof client.v1>['settlements']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1LocationIdSettlementsSettlementIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1LocationIdSettlementsSettlementIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ApplePayDomainsMutationKey() {
  return ['v2', '/v2/apple-pay/domains', 'POST'] as const
}

export function getPostV2ApplePayDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['apple-pay']['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['apple-pay']['domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[0]
      options?: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ApplePayDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['apple-pay'].domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ApplePayDomains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['apple-pay']['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['apple-pay']['domains']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[0]
          options?: Parameters<(typeof client.v2)['apple-pay']['domains']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ApplePayDomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2BankAccountsQueryKey(
  options?: Parameters<(typeof client.v2)['bank-accounts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/bank-accounts', keyArgs] as const
}

export function getV2BankAccountsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['bank-accounts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BankAccountsQueryKey>
  >({
    queryKey: getV2BankAccountsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['bank-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2BankAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BankAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['bank-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2BankAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2BankAccounts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BankAccountsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['bank-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2BankAccountsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2BankAccountsByV1IdV1BankAccountIdQueryKey(
  params: Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0],
) {
  return ['v2', '/v2/bank-accounts/by-v1-id/{v1_bank_account_id}', params] as const
}

export function getV2BankAccountsByV1IdV1BankAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BankAccountsByV1IdV1BankAccountIdQueryKey>
  >({
    queryKey: getV2BankAccountsByV1IdV1BankAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['bank-accounts']
        ['by-v1-id'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BankAccountsByV1IdV1BankAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BankAccountsByV1IdV1BankAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BankAccountsByV1IdV1BankAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BankAccountsByV1IdV1BankAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BankAccountsByV1IdV1BankAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BankAccountsByV1IdV1BankAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BankAccountsBankAccountIdQueryKey(
  params: Parameters<(typeof client.v2)['bank-accounts']>[0],
) {
  return ['v2', '/v2/bank-accounts/{bank_account_id}', params] as const
}

export function getV2BankAccountsBankAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BankAccountsBankAccountIdQueryKey>
  >({
    queryKey: getV2BankAccountsBankAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['bank-accounts'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2BankAccountsBankAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BankAccountsBankAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BankAccountsBankAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BankAccountsBankAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['bank-accounts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BankAccountsBankAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BankAccountsBankAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2BookingsMutationKey() {
  return ['v2', '/v2/bookings', 'POST'] as const
}

export function getPostV2BookingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.bookings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.bookings.post>[0]
      options?: Parameters<typeof client.v2.bookings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Bookings<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bookings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.bookings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.bookings.post>[0]
          options?: Parameters<typeof client.v2.bookings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2BookingsAvailabilitySearchMutationKey() {
  return ['v2', '/v2/bookings/availability/search', 'POST'] as const
}

export function getPostV2BookingsAvailabilitySearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.bookings.availability.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.bookings.availability.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.bookings.availability.search.post>[0]
      options?: Parameters<typeof client.v2.bookings.availability.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsAvailabilitySearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings.availability.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsAvailabilitySearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.bookings.availability.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.bookings.availability.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.bookings.availability.search.post>[0]
          options?: Parameters<typeof client.v2.bookings.availability.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsAvailabilitySearchMutationOptions<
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

export function getV2BookingsBusinessBookingProfileQueryKey() {
  return ['v2', '/v2/bookings/business-booking-profile'] as const
}

export function getV2BookingsBusinessBookingProfileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.bookings)['business-booking-profile']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBusinessBookingProfileQueryKey>
  >({
    queryKey: getV2BookingsBusinessBookingProfileQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.bookings['business-booking-profile'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBusinessBookingProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBusinessBookingProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.bookings)['business-booking-profile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BookingsBusinessBookingProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBusinessBookingProfile<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBusinessBookingProfileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.bookings)['business-booking-profile']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BookingsBusinessBookingProfileQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BookingsTeamMemberBookingProfilesQueryKey(
  options?: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/bookings/team-member-booking-profiles', keyArgs] as const
}

export function getV2BookingsTeamMemberBookingProfilesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>
    >['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsTeamMemberBookingProfilesQueryKey>
  >({
    queryKey: getV2BookingsTeamMemberBookingProfilesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.bookings['team-member-booking-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsTeamMemberBookingProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsTeamMemberBookingProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BookingsTeamMemberBookingProfilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsTeamMemberBookingProfiles<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsTeamMemberBookingProfilesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BookingsTeamMemberBookingProfilesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryKey(
  params: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0],
) {
  return ['v2', '/v2/bookings/team-member-booking-profiles/{team_member_id}', params] as const
}

export function getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryKey>
  >({
    queryKey: getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.bookings['team-member-booking-profiles'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsTeamMemberBookingProfilesTeamMemberId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsTeamMemberBookingProfilesTeamMemberId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2BookingsBookingIdQueryKey(params: Parameters<typeof client.v2.bookings>[0]) {
  return ['v2', '/v2/bookings/{booking_id}', params] as const
}

export function getV2BookingsBookingIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2BookingsBookingIdQueryKey>
  >({
    queryKey: getV2BookingsBookingIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .bookings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2BookingsBookingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2BookingsBookingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2BookingsBookingId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2BookingsBookingIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2BookingsBookingIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2BookingsBookingIdMutationKey() {
  return ['v2', '/v2/bookings/{booking_id}', 'PUT'] as const
}

export function getPutV2BookingsBookingIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.bookings>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.bookings>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2BookingsBookingIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2BookingsBookingId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.bookings>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.bookings>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2BookingsBookingIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2BookingsBookingIdCancelMutationKey() {
  return ['v2', '/v2/bookings/{booking_id}/cancel', 'POST'] as const
}

export function getPostV2BookingsBookingIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.bookings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BookingsBookingIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bookings(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BookingsBookingIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.bookings>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.bookings>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2BookingsBookingIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getV2CardsQueryKey(options?: Parameters<typeof client.v2.cards.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cards', keyArgs] as const
}

export function getV2CardsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cards.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.cards.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CardsQueryKey>
  >({
    queryKey: getV2CardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Cards<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Cards<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2CardsMutationKey() {
  return ['v2', '/v2/cards', 'POST'] as const
}

export function getPostV2CardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.cards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.cards.post>[0]
      options?: Parameters<typeof client.v2.cards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Cards<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.cards.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.cards.post>[0]
          options?: Parameters<typeof client.v2.cards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CardsCardIdQueryKey(params: Parameters<typeof client.v2.cards>[0]) {
  return ['v2', '/v2/cards/{card_id}', params] as const
}

export function getV2CardsCardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.cards>[0],
  options?: Parameters<ReturnType<typeof client.v2.cards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CardsCardIdQueryKey>
  >({
    queryKey: getV2CardsCardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .cards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.cards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CardsCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CardsCardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.cards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CardsCardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CardsCardIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2CardsCardIdDisableMutationKey() {
  return ['v2', '/v2/cards/{card_id}/disable', 'POST'] as const
}

export function getPostV2CardsCardIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.cards>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.cards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.cards>['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CardsCardIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.cards(params).disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CardsCardIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.cards>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.cards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.cards>['disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.cards>['disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CardsCardIdDisableMutationOptions<TError, TOnMutateResult>(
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

export function getV2CashDrawersShiftsQueryKey(
  options: Parameters<(typeof client.v2)['cash-drawers']['shifts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cash-drawers/shifts', keyArgs] as const
}

export function getV2CashDrawersShiftsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.v2)['cash-drawers']['shifts']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CashDrawersShiftsQueryKey>
  >({
    queryKey: getV2CashDrawersShiftsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['cash-drawers'].shifts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CashDrawersShifts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CashDrawersShiftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['cash-drawers']['shifts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CashDrawersShiftsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CashDrawersShifts<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CashDrawersShiftsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['cash-drawers']['shifts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CashDrawersShiftsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CashDrawersShiftsShiftIdQueryKey(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cash-drawers/shifts/{shift_id}', params, keyArgs] as const
}

export function getV2CashDrawersShiftsShiftIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CashDrawersShiftsShiftIdQueryKey>
  >({
    queryKey: getV2CashDrawersShiftsShiftIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['cash-drawers']
        .shifts(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CashDrawersShiftsShiftId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CashDrawersShiftsShiftIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CashDrawersShiftsShiftIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CashDrawersShiftsShiftId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CashDrawersShiftsShiftIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CashDrawersShiftsShiftIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CashDrawersShiftsShiftIdEventsQueryKey(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cash-drawers/shifts/{shift_id}/events', params, keyArgs] as const
}

export function getV2CashDrawersShiftsShiftIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CashDrawersShiftsShiftIdEventsQueryKey>
  >({
    queryKey: getV2CashDrawersShiftsShiftIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['cash-drawers']
        .shifts(params)
        .events.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CashDrawersShiftsShiftIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CashDrawersShiftsShiftIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getV2CashDrawersShiftsShiftIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CashDrawersShiftsShiftIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CashDrawersShiftsShiftIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2CashDrawersShiftsShiftIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2CatalogBatchDeleteMutationKey() {
  return ['v2', '/v2/catalog/batch-delete', 'POST'] as const
}

export function getPostV2CatalogBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['batch-delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['batch-delete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog['batch-delete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['batch-delete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.catalog)['batch-delete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[0]
          options?: Parameters<(typeof client.v2.catalog)['batch-delete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CatalogBatchDeleteMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2CatalogBatchRetrieveMutationKey() {
  return ['v2', '/v2/catalog/batch-retrieve', 'POST'] as const
}

export function getPostV2CatalogBatchRetrieveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['batch-retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['batch-retrieve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogBatchRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog['batch-retrieve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogBatchRetrieve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['batch-retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.catalog)['batch-retrieve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[0]
          options?: Parameters<(typeof client.v2.catalog)['batch-retrieve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CatalogBatchRetrieveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2CatalogBatchUpsertMutationKey() {
  return ['v2', '/v2/catalog/batch-upsert', 'POST'] as const
}

export function getPostV2CatalogBatchUpsertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['batch-upsert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['batch-upsert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogBatchUpsertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog['batch-upsert'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogBatchUpsert<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['batch-upsert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.catalog)['batch-upsert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[0]
          options?: Parameters<(typeof client.v2.catalog)['batch-upsert']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CatalogBatchUpsertMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CatalogInfoQueryKey() {
  return ['v2', '/v2/catalog/info'] as const
}

export function getV2CatalogInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.info.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.catalog.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CatalogInfoQueryKey>
  >({
    queryKey: getV2CatalogInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.catalog.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CatalogInfo<
  TData = Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CatalogInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CatalogInfo<
  TData = Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogInfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CatalogInfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CatalogListQueryKey(
  options?: Parameters<typeof client.v2.catalog.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/catalog/list', keyArgs] as const
}

export function getV2CatalogListQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.list.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.catalog.list.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CatalogListQueryKey>
  >({
    queryKey: getV2CatalogListQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.catalog.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CatalogList<
  TData = Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CatalogListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CatalogList<
  TData = Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogListQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CatalogListQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2CatalogObjectMutationKey() {
  return ['v2', '/v2/catalog/object', 'POST'] as const
}

export function getPostV2CatalogObjectMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.object.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.object.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.catalog.object.post>[0]
      options?: Parameters<typeof client.v2.catalog.object.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogObjectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog.object.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogObject<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.object.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.catalog.object.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.catalog.object.post>[0]
          options?: Parameters<typeof client.v2.catalog.object.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CatalogObjectMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CatalogObjectObjectIdQueryKey(
  params: Parameters<typeof client.v2.catalog.object>[0],
  options?: Parameters<ReturnType<typeof client.v2.catalog.object>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/catalog/object/{object_id}', params, keyArgs] as const
}

export function getV2CatalogObjectObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.catalog.object>[0],
  options?: Parameters<ReturnType<typeof client.v2.catalog.object>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CatalogObjectObjectIdQueryKey>
  >({
    queryKey: getV2CatalogObjectObjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.catalog
        .object(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CatalogObjectObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.catalog.object>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogObjectObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.catalog.object>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CatalogObjectObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CatalogObjectObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.catalog.object>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogObjectObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.catalog.object>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CatalogObjectObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2CatalogObjectObjectIdMutationKey() {
  return ['v2', '/v2/catalog/object/{object_id}', 'DELETE'] as const
}

export function getDeleteV2CatalogObjectObjectIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.catalog.object>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CatalogObjectObjectIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog.object(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CatalogObjectObjectId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.catalog.object>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.catalog.object>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2CatalogObjectObjectIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2CatalogSearchMutationKey() {
  return ['v2', '/v2/catalog/search', 'POST'] as const
}

export function getPostV2CatalogSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.catalog.search.post>[0]
      options?: Parameters<typeof client.v2.catalog.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.catalog.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.catalog.search.post>[0]
          options?: Parameters<typeof client.v2.catalog.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CatalogSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2CatalogSearchCatalogItemsMutationKey() {
  return ['v2', '/v2/catalog/search-catalog-items', 'POST'] as const
}

export function getPostV2CatalogSearchCatalogItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['search-catalog-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['search-catalog-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogSearchCatalogItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog['search-catalog-items'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogSearchCatalogItems<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['search-catalog-items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.catalog)['search-catalog-items']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[0]
          options?: Parameters<(typeof client.v2.catalog)['search-catalog-items']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CatalogSearchCatalogItemsMutationOptions<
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

export function getPostV2CatalogUpdateItemModifierListsMutationKey() {
  return ['v2', '/v2/catalog/update-item-modifier-lists', 'POST'] as const
}

export function getPostV2CatalogUpdateItemModifierListsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogUpdateItemModifierListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog['update-item-modifier-lists'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogUpdateItemModifierLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[0]
          options?: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CatalogUpdateItemModifierListsMutationOptions<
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

export function getPostV2CatalogUpdateItemTaxesMutationKey() {
  return ['v2', '/v2/catalog/update-item-taxes', 'POST'] as const
}

export function getPostV2CatalogUpdateItemTaxesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['update-item-taxes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.catalog)['update-item-taxes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[0]
      options?: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogUpdateItemTaxesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog['update-item-taxes'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogUpdateItemTaxes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.catalog)['update-item-taxes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.catalog)['update-item-taxes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[0]
          options?: Parameters<(typeof client.v2.catalog)['update-item-taxes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CatalogUpdateItemTaxesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CustomersQueryKey(options?: Parameters<typeof client.v2.customers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers', keyArgs] as const
}

export function getV2CustomersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.customers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersQueryKey>
  >({
    queryKey: getV2CustomersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CustomersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2CustomersMutationKey() {
  return ['v2', '/v2/customers', 'POST'] as const
}

export function getPostV2CustomersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.customers.post>[0]
      options?: Parameters<typeof client.v2.customers.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Customers<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.customers.post>[0]
          options?: Parameters<typeof client.v2.customers.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CustomersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CustomersGroupsQueryKey(
  options?: Parameters<typeof client.v2.customers.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/groups', keyArgs] as const
}

export function getV2CustomersGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.groups.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.customers.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersGroupsQueryKey>
  >({
    queryKey: getV2CustomersGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.customers.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.customers.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CustomersGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CustomersGroups<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.groups.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.groups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.customers.groups.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CustomersGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2CustomersGroupsMutationKey() {
  return ['v2', '/v2/customers/groups', 'POST'] as const
}

export function getPostV2CustomersGroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.customers.groups.post>[0]
      options?: Parameters<typeof client.v2.customers.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersGroups<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.customers.groups.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.customers.groups.post>[0]
          options?: Parameters<typeof client.v2.customers.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CustomersGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CustomersGroupsGroupIdQueryKey(
  params: Parameters<typeof client.v2.customers.groups>[0],
) {
  return ['v2', '/v2/customers/groups/{group_id}', params] as const
}

export function getV2CustomersGroupsGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.groups>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers.groups>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersGroupsGroupIdQueryKey>
  >({
    queryKey: getV2CustomersGroupsGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.customers
        .groups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.groups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersGroupsGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.groups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersGroupsGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers.groups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersGroupsGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2CustomersGroupsGroupIdMutationKey() {
  return ['v2', '/v2/customers/groups/{group_id}', 'PUT'] as const
}

export function getPutV2CustomersGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customers.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CustomersGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CustomersGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.customers.groups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2CustomersGroupsGroupIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2CustomersGroupsGroupIdMutationKey() {
  return ['v2', '/v2/customers/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteV2CustomersGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customers.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersGroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.customers.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2CustomersGroupsGroupIdMutationOptions<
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

export function getPostV2CustomersSearchMutationKey() {
  return ['v2', '/v2/customers/search', 'POST'] as const
}

export function getPostV2CustomersSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.customers.search.post>[0]
      options?: Parameters<typeof client.v2.customers.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.customers.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.customers.search.post>[0]
          options?: Parameters<typeof client.v2.customers.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CustomersSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CustomersSegmentsQueryKey(
  options?: Parameters<typeof client.v2.customers.segments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/customers/segments', keyArgs] as const
}

export function getV2CustomersSegmentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.segments.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.customers.segments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.customers.segments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersSegmentsQueryKey>
  >({
    queryKey: getV2CustomersSegmentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.customers.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.customers.segments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CustomersSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CustomersSegments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.customers.segments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.segments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.customers.segments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersSegmentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CustomersSegmentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CustomersSegmentsSegmentIdQueryKey(
  params: Parameters<typeof client.v2.customers.segments>[0],
) {
  return ['v2', '/v2/customers/segments/{segment_id}', params] as const
}

export function getV2CustomersSegmentsSegmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.segments>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers.segments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersSegmentsSegmentIdQueryKey>
  >({
    queryKey: getV2CustomersSegmentsSegmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.customers
        .segments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.segments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersSegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersSegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersSegmentsSegmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers.segments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersSegmentsSegmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers.segments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersSegmentsSegmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdQueryKey(
  params: Parameters<typeof client.v2.customers>[0],
) {
  return ['v2', '/v2/customers/{customer_id}', params] as const
}

export function getV2CustomersCustomerIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2CustomersCustomerIdQueryKey>
  >({
    queryKey: getV2CustomersCustomerIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .customers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2CustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2CustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2CustomersCustomerId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CustomersCustomerIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2CustomersCustomerIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2CustomersCustomerIdMutationKey() {
  return ['v2', '/v2/customers/{customer_id}', 'PUT'] as const
}

export function getPutV2CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.customers>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.customers>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2CustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2CustomersCustomerIdMutationKey() {
  return ['v2', '/v2/customers/{customer_id}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.customers>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2CustomersCustomerIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2CustomersCustomerIdCardsMutationKey() {
  return ['v2', '/v2/customers/{customer_id}/cards', 'POST'] as const
}

export function getPostV2CustomersCustomerIdCardsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['cards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.customers>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.customers>['cards']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CustomersCustomerIdCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(params).cards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CustomersCustomerIdCards<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.customers>['cards']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.customers>['cards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.customers>['cards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2CustomersCustomerIdCardsMutationOptions<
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

export function getDeleteV2CustomersCustomerIdCardsCardIdMutationKey() {
  return ['v2', '/v2/customers/{customer_id}/cards/{card_id}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdCardsCardIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['cards']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdCardsCardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(params).cards(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerIdCardsCardId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['cards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['cards']>['delete']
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
  const mutationDefaults = getDeleteV2CustomersCustomerIdCardsCardIdMutationOptions<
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

export function getPutV2CustomersCustomerIdGroupsGroupIdMutationKey() {
  return ['v2', '/v2/customers/{customer_id}/groups/{group_id}', 'PUT'] as const
}

export function getPutV2CustomersCustomerIdGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2CustomersCustomerIdGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.customers(params).groups(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2CustomersCustomerIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']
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
  const mutationDefaults = getPutV2CustomersCustomerIdGroupsGroupIdMutationOptions<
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

export function getDeleteV2CustomersCustomerIdGroupsGroupIdMutationKey() {
  return ['v2', '/v2/customers/{customer_id}/groups/{group_id}', 'DELETE'] as const
}

export function getDeleteV2CustomersCustomerIdGroupsGroupIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['groups']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CustomersCustomerIdGroupsGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .customers(params)
        .groups(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CustomersCustomerIdGroupsGroupId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.customers>[0],
  params2: Parameters<ReturnType<typeof client.v2.customers>['groups']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.customers>['groups']>['delete']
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
  const mutationDefaults = getDeleteV2CustomersCustomerIdGroupsGroupIdMutationOptions<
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

export function getV2DevicesCodesQueryKey(
  options?: Parameters<typeof client.v2.devices.codes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/devices/codes', keyArgs] as const
}

export function getV2DevicesCodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.devices.codes.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.devices.codes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2DevicesCodesQueryKey>
  >({
    queryKey: getV2DevicesCodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.devices.codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2DevicesCodes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.devices.codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DevicesCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.devices.codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DevicesCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2DevicesCodes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.devices.codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DevicesCodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.devices.codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DevicesCodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2DevicesCodesMutationKey() {
  return ['v2', '/v2/devices/codes', 'POST'] as const
}

export function getPostV2DevicesCodesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.devices.codes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.devices.codes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.devices.codes.post>[0]
      options?: Parameters<typeof client.v2.devices.codes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DevicesCodesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.devices.codes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DevicesCodes<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.devices.codes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.devices.codes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.devices.codes.post>[0]
          options?: Parameters<typeof client.v2.devices.codes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DevicesCodesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DevicesCodesIdQueryKey(params: Parameters<typeof client.v2.devices.codes>[0]) {
  return ['v2', '/v2/devices/codes/{id}', params] as const
}

export function getV2DevicesCodesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.devices.codes>[0],
  options?: Parameters<ReturnType<typeof client.v2.devices.codes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DevicesCodesIdQueryKey>
  >({
    queryKey: getV2DevicesCodesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.devices
        .codes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DevicesCodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.devices.codes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DevicesCodesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.devices.codes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DevicesCodesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2DevicesCodesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.devices.codes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DevicesCodesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.devices.codes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DevicesCodesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2DisputesQueryKey(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes', keyArgs] as const
}

export function getV2DisputesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisputesQueryKey>
  >({
    queryKey: getV2DisputesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Disputes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2DisputesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Disputes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2DisputesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2DisputesDisputeIdQueryKey(params: Parameters<typeof client.v2.disputes>[0]) {
  return ['v2', '/v2/disputes/{dispute_id}', params] as const
}

export function getV2DisputesDisputeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisputesDisputeIdQueryKey>
  >({
    queryKey: getV2DisputesDisputeIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .disputes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DisputesDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DisputesDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DisputesDisputeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DisputesDisputeIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2DisputesDisputeIdAcceptMutationKey() {
  return ['v2', '/v2/disputes/{dispute_id}/accept', 'POST'] as const
}

export function getPostV2DisputesDisputeIdAcceptMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.disputes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['accept']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DisputesDisputeIdAcceptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.disputes(params).accept.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DisputesDisputeIdAccept<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['accept']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['accept']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.disputes>['accept']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DisputesDisputeIdAcceptMutationOptions<TError, TOnMutateResult>(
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

export function getV2DisputesDisputeIdEvidenceQueryKey(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes/{dispute_id}/evidence', params, keyArgs] as const
}

export function getV2DisputesDisputeIdEvidenceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisputesDisputeIdEvidenceQueryKey>
  >({
    queryKey: getV2DisputesDisputeIdEvidenceQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .disputes(params)
        .evidence.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DisputesDisputeIdEvidence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdEvidenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DisputesDisputeIdEvidenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DisputesDisputeIdEvidence<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdEvidenceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DisputesDisputeIdEvidenceQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2DisputesDisputeIdEvidenceTextMutationKey() {
  return ['v2', '/v2/disputes/{dispute_id}/evidence-text', 'POST'] as const
}

export function getPostV2DisputesDisputeIdEvidenceTextMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.disputes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DisputesDisputeIdEvidenceTextMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.disputes(params)['evidence-text'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DisputesDisputeIdEvidenceText<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence-text']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DisputesDisputeIdEvidenceTextMutationOptions<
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

export function getV2DisputesDisputeIdEvidenceEvidenceIdQueryKey(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
) {
  return ['v2', '/v2/disputes/{dispute_id}/evidence/{evidence_id}', params, params2] as const
}

export function getV2DisputesDisputeIdEvidenceEvidenceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2DisputesDisputeIdEvidenceEvidenceIdQueryKey>
  >({
    queryKey: getV2DisputesDisputeIdEvidenceEvidenceIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .disputes(params)
        .evidence(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2DisputesDisputeIdEvidenceEvidenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdEvidenceEvidenceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2DisputesDisputeIdEvidenceEvidenceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2DisputesDisputeIdEvidenceEvidenceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2DisputesDisputeIdEvidenceEvidenceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2DisputesDisputeIdEvidenceEvidenceIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2DisputesDisputeIdEvidenceEvidenceIdMutationKey() {
  return ['v2', '/v2/disputes/{dispute_id}/evidence/{evidence_id}', 'DELETE'] as const
}

export function getDeleteV2DisputesDisputeIdEvidenceEvidenceIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DisputesDisputeIdEvidenceEvidenceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .disputes(params)
        .evidence(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DisputesDisputeIdEvidenceEvidenceId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  params2: Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['delete']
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
  const mutationDefaults = getDeleteV2DisputesDisputeIdEvidenceEvidenceIdMutationOptions<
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

export function getPostV2DisputesDisputeIdSubmitEvidenceMutationKey() {
  return ['v2', '/v2/disputes/{dispute_id}/submit-evidence', 'POST'] as const
}

export function getPostV2DisputesDisputeIdSubmitEvidenceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.disputes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DisputesDisputeIdSubmitEvidenceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .disputes(params)
        ['submit-evidence'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DisputesDisputeIdSubmitEvidence<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.disputes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2DisputesDisputeIdSubmitEvidenceMutationOptions<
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

export function getV2EmployeesQueryKey(options?: Parameters<typeof client.v2.employees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/employees', keyArgs] as const
}

export function getV2EmployeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.employees.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.employees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmployeesQueryKey>
  >({
    queryKey: getV2EmployeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.employees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Employees<
  TData = Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Employees<
  TData = Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EmployeesIdQueryKey(params: Parameters<typeof client.v2.employees>[0]) {
  return ['v2', '/v2/employees/{id}', params] as const
}

export function getV2EmployeesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.employees>[0],
  options?: Parameters<ReturnType<typeof client.v2.employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EmployeesIdQueryKey>
  >({
    queryKey: getV2EmployeesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .employees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2EmployeesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmployeesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EmployeesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EmployeesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EmployeesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EmployeesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2GiftCardsQueryKey(
  options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/gift-cards', keyArgs] as const
}

export function getV2GiftCardsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2GiftCardsQueryKey>
  >({
    queryKey: getV2GiftCardsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['gift-cards'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2GiftCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GiftCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2GiftCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2GiftCards<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GiftCardsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2GiftCardsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2GiftCardsMutationKey() {
  return ['v2', '/v2/gift-cards', 'POST'] as const
}

export function getPostV2GiftCardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['gift-cards']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v2)['gift-cards']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['gift-cards']['post']>[0]
      options?: Parameters<(typeof client.v2)['gift-cards']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2GiftCardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['gift-cards'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2GiftCards<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['gift-cards']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['gift-cards']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['gift-cards']['post']>[0]
          options?: Parameters<(typeof client.v2)['gift-cards']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2GiftCardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2GiftCardsActivitiesQueryKey(
  options?: Parameters<(typeof client.v2)['gift-cards']['activities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/gift-cards/activities', keyArgs] as const
}

export function getV2GiftCardsActivitiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2)['gift-cards']['activities']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2GiftCardsActivitiesQueryKey>
  >({
    queryKey: getV2GiftCardsActivitiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['gift-cards'].activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2GiftCardsActivities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GiftCardsActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['gift-cards']['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2GiftCardsActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2GiftCardsActivities<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GiftCardsActivitiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['gift-cards']['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2GiftCardsActivitiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2GiftCardsActivitiesMutationKey() {
  return ['v2', '/v2/gift-cards/activities', 'POST'] as const
}

export function getPostV2GiftCardsActivitiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[0]
      options?: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2GiftCardsActivitiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['gift-cards'].activities.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2GiftCardsActivities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[0]
          options?: Parameters<(typeof client.v2)['gift-cards']['activities']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2GiftCardsActivitiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2GiftCardsFromGanMutationKey() {
  return ['v2', '/v2/gift-cards/from-gan', 'POST'] as const
}

export function getPostV2GiftCardsFromGanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-gan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-gan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[0]
      options?: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2GiftCardsFromGanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['gift-cards']['from-gan'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2GiftCardsFromGan<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-gan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-gan']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[0]
          options?: Parameters<(typeof client.v2)['gift-cards']['from-gan']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2GiftCardsFromGanMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2GiftCardsFromNonceMutationKey() {
  return ['v2', '/v2/gift-cards/from-nonce', 'POST'] as const
}

export function getPostV2GiftCardsFromNonceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-nonce']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-nonce']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[0]
      options?: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2GiftCardsFromNonceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['gift-cards']['from-nonce'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2GiftCardsFromNonce<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-nonce']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['gift-cards']['from-nonce']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[0]
          options?: Parameters<(typeof client.v2)['gift-cards']['from-nonce']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2GiftCardsFromNonceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2GiftCardsGiftCardIdLinkCustomerMutationKey() {
  return ['v2', '/v2/gift-cards/{gift_card_id}/link-customer', 'POST'] as const
}

export function getPostV2GiftCardsGiftCardIdLinkCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['gift-cards']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2GiftCardsGiftCardIdLinkCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['gift-cards'](params)['link-customer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2GiftCardsGiftCardIdLinkCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['gift-cards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']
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
  const mutationDefaults = getPostV2GiftCardsGiftCardIdLinkCustomerMutationOptions<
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

export function getPostV2GiftCardsGiftCardIdUnlinkCustomerMutationKey() {
  return ['v2', '/v2/gift-cards/{gift_card_id}/unlink-customer', 'POST'] as const
}

export function getPostV2GiftCardsGiftCardIdUnlinkCustomerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['gift-cards']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>[0]
      options?: Parameters<
        ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2GiftCardsGiftCardIdUnlinkCustomerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['gift-cards'](params)['unlink-customer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2GiftCardsGiftCardIdUnlinkCustomer<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['gift-cards']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['gift-cards']>['unlink-customer']['post']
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
  const mutationDefaults = getPostV2GiftCardsGiftCardIdUnlinkCustomerMutationOptions<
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

export function getV2GiftCardsIdQueryKey(params: Parameters<(typeof client.v2)['gift-cards']>[0]) {
  return ['v2', '/v2/gift-cards/{id}', params] as const
}

export function getV2GiftCardsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['gift-cards']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2GiftCardsIdQueryKey>
  >({
    queryKey: getV2GiftCardsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['gift-cards'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2GiftCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['gift-cards']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GiftCardsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2GiftCardsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2GiftCardsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['gift-cards']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2GiftCardsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2GiftCardsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2InventoryAdjustmentAdjustmentIdQueryKey(
  params: Parameters<typeof client.v2.inventory.adjustment>[0],
) {
  return ['v2', '/v2/inventory/adjustment/{adjustment_id}', params] as const
}

export function getV2InventoryAdjustmentAdjustmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustment>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventory.adjustment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InventoryAdjustmentAdjustmentIdQueryKey>
  >({
    queryKey: getV2InventoryAdjustmentAdjustmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.inventory
        .adjustment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2InventoryAdjustmentAdjustmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustment>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryAdjustmentAdjustmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory.adjustment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2InventoryAdjustmentAdjustmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2InventoryAdjustmentAdjustmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustment>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryAdjustmentAdjustmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory.adjustment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2InventoryAdjustmentAdjustmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2InventoryAdjustmentsAdjustmentIdQueryKey(
  params: Parameters<typeof client.v2.inventory.adjustments>[0],
) {
  return ['v2', '/v2/inventory/adjustments/{adjustment_id}', params] as const
}

export function getV2InventoryAdjustmentsAdjustmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustments>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventory.adjustments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InventoryAdjustmentsAdjustmentIdQueryKey>
  >({
    queryKey: getV2InventoryAdjustmentsAdjustmentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.inventory
        .adjustments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2InventoryAdjustmentsAdjustmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryAdjustmentsAdjustmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory.adjustments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2InventoryAdjustmentsAdjustmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2InventoryAdjustmentsAdjustmentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.adjustments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryAdjustmentsAdjustmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory.adjustments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2InventoryAdjustmentsAdjustmentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2InventoryBatchChangeMutationKey() {
  return ['v2', '/v2/inventory/batch-change', 'POST'] as const
}

export function getPostV2InventoryBatchChangeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory)['batch-change']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory)['batch-change']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InventoryBatchChangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.inventory['batch-change'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventoryBatchChange<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory)['batch-change']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.inventory)['batch-change']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[0]
          options?: Parameters<(typeof client.v2.inventory)['batch-change']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InventoryBatchChangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2InventoryBatchRetrieveChangesMutationKey() {
  return ['v2', '/v2/inventory/batch-retrieve-changes', 'POST'] as const
}

export function getPostV2InventoryBatchRetrieveChangesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InventoryBatchRetrieveChangesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.inventory['batch-retrieve-changes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventoryBatchRetrieveChanges<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[0]
          options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-changes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InventoryBatchRetrieveChangesMutationOptions<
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

export function getPostV2InventoryBatchRetrieveCountsMutationKey() {
  return ['v2', '/v2/inventory/batch-retrieve-counts', 'POST'] as const
}

export function getPostV2InventoryBatchRetrieveCountsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InventoryBatchRetrieveCountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.inventory['batch-retrieve-counts'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventoryBatchRetrieveCounts<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[0]
          options?: Parameters<(typeof client.v2.inventory)['batch-retrieve-counts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InventoryBatchRetrieveCountsMutationOptions<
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

export function getPostV2InventoryChangesBatchCreateMutationKey() {
  return ['v2', '/v2/inventory/changes/batch-create', 'POST'] as const
}

export function getPostV2InventoryChangesBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InventoryChangesBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.inventory.changes['batch-create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventoryChangesBatchCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[0]
          options?: Parameters<(typeof client.v2.inventory.changes)['batch-create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InventoryChangesBatchCreateMutationOptions<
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

export function getPostV2InventoryChangesBatchRetrieveMutationKey() {
  return ['v2', '/v2/inventory/changes/batch-retrieve', 'POST'] as const
}

export function getPostV2InventoryChangesBatchRetrieveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InventoryChangesBatchRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.inventory.changes['batch-retrieve'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventoryChangesBatchRetrieve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[0]
          options?: Parameters<(typeof client.v2.inventory.changes)['batch-retrieve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InventoryChangesBatchRetrieveMutationOptions<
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

export function getPostV2InventoryCountsBatchRetrieveMutationKey() {
  return ['v2', '/v2/inventory/counts/batch-retrieve', 'POST'] as const
}

export function getPostV2InventoryCountsBatchRetrieveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[0]
      options?: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InventoryCountsBatchRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.inventory.counts['batch-retrieve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InventoryCountsBatchRetrieve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[0]
          options?: Parameters<(typeof client.v2.inventory.counts)['batch-retrieve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InventoryCountsBatchRetrieveMutationOptions<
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

export function getV2InventoryPhysicalCountPhysicalCountIdQueryKey(
  params: Parameters<(typeof client.v2.inventory)['physical-count']>[0],
) {
  return ['v2', '/v2/inventory/physical-count/{physical_count_id}', params] as const
}

export function getV2InventoryPhysicalCountPhysicalCountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-count']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InventoryPhysicalCountPhysicalCountIdQueryKey>
  >({
    queryKey: getV2InventoryPhysicalCountPhysicalCountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.inventory['physical-count'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2InventoryPhysicalCountPhysicalCountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-count']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryPhysicalCountPhysicalCountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2InventoryPhysicalCountPhysicalCountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2InventoryPhysicalCountPhysicalCountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-count']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryPhysicalCountPhysicalCountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2InventoryPhysicalCountPhysicalCountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2InventoryPhysicalCountsPhysicalCountIdQueryKey(
  params: Parameters<(typeof client.v2.inventory)['physical-counts']>[0],
) {
  return ['v2', '/v2/inventory/physical-counts/{physical_count_id}', params] as const
}

export function getV2InventoryPhysicalCountsPhysicalCountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-counts']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InventoryPhysicalCountsPhysicalCountIdQueryKey>
  >({
    queryKey: getV2InventoryPhysicalCountsPhysicalCountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.inventory['physical-counts'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2InventoryPhysicalCountsPhysicalCountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-counts']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryPhysicalCountsPhysicalCountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2InventoryPhysicalCountsPhysicalCountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2InventoryPhysicalCountsPhysicalCountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.inventory)['physical-counts']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryPhysicalCountsPhysicalCountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2InventoryPhysicalCountsPhysicalCountIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2InventoryTransfersTransferIdQueryKey(
  params: Parameters<typeof client.v2.inventory.transfers>[0],
) {
  return ['v2', '/v2/inventory/transfers/{transfer_id}', params] as const
}

export function getV2InventoryTransfersTransferIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.transfers>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventory.transfers>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InventoryTransfersTransferIdQueryKey>
  >({
    queryKey: getV2InventoryTransfersTransferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.inventory
        .transfers(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2InventoryTransfersTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.transfers>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryTransfersTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory.transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2InventoryTransfersTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2InventoryTransfersTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory.transfers>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryTransfersTransferIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory.transfers>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2InventoryTransfersTransferIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2InventoryCatalogObjectIdQueryKey(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventory>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventory/{catalog_object_id}', params, keyArgs] as const
}

export function getV2InventoryCatalogObjectIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventory>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InventoryCatalogObjectIdQueryKey>
  >({
    queryKey: getV2InventoryCatalogObjectIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .inventory(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2InventoryCatalogObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryCatalogObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2InventoryCatalogObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2InventoryCatalogObjectId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryCatalogObjectIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2InventoryCatalogObjectIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2InventoryCatalogObjectIdChangesQueryKey(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventory>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventory/{catalog_object_id}/changes', params, keyArgs] as const
}

export function getV2InventoryCatalogObjectIdChangesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: Parameters<ReturnType<typeof client.v2.inventory>['changes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InventoryCatalogObjectIdChangesQueryKey>
  >({
    queryKey: getV2InventoryCatalogObjectIdChangesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .inventory(params)
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2InventoryCatalogObjectIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryCatalogObjectIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2InventoryCatalogObjectIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2InventoryCatalogObjectIdChanges<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.inventory>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InventoryCatalogObjectIdChangesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.inventory>['changes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2InventoryCatalogObjectIdChangesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2InvoicesQueryKey(options: Parameters<typeof client.v2.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/invoices', keyArgs] as const
}

export function getV2InvoicesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(options: Parameters<typeof client.v2.invoices.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicesQueryKey>
  >({
    queryKey: getV2InvoicesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Invoices<
  TData = Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2InvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2InvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Invoices<
  TData = Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2InvoicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2InvoicesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2InvoicesMutationKey() {
  return ['v2', '/v2/invoices', 'POST'] as const
}

export function getPostV2InvoicesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.invoices.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.invoices.post>[0]
      options?: Parameters<typeof client.v2.invoices.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoices.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Invoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.invoices.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.invoices.post>[0]
          options?: Parameters<typeof client.v2.invoices.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InvoicesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2InvoicesSearchMutationKey() {
  return ['v2', '/v2/invoices/search', 'POST'] as const
}

export function getPostV2InvoicesSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.invoices.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.invoices.search.post>[0]
      options?: Parameters<typeof client.v2.invoices.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicesSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoices.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InvoicesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.invoices.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.invoices.search.post>[0]
          options?: Parameters<typeof client.v2.invoices.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InvoicesSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2InvoicesInvoiceIdQueryKey(params: Parameters<typeof client.v2.invoices>[0]) {
  return ['v2', '/v2/invoices/{invoice_id}', params] as const
}

export function getV2InvoicesInvoiceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2InvoicesInvoiceIdQueryKey>
  >({
    queryKey: getV2InvoicesInvoiceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .invoices(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2InvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2InvoicesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2InvoicesInvoiceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2InvoicesInvoiceIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2InvoicesInvoiceIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2InvoicesInvoiceIdMutationKey() {
  return ['v2', '/v2/invoices/{invoice_id}', 'PUT'] as const
}

export function getPutV2InvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoices>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoices>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2InvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoices(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2InvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.invoices>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.invoices>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2InvoicesInvoiceIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2InvoicesInvoiceIdMutationKey() {
  return ['v2', '/v2/invoices/{invoice_id}', 'DELETE'] as const
}

export function getDeleteV2InvoicesInvoiceIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2InvoicesInvoiceIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoices(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2InvoicesInvoiceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.invoices>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2InvoicesInvoiceIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2InvoicesInvoiceIdCancelMutationKey() {
  return ['v2', '/v2/invoices/{invoice_id}/cancel', 'POST'] as const
}

export function getPostV2InvoicesInvoiceIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicesInvoiceIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoices(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InvoicesInvoiceIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.invoices>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InvoicesInvoiceIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2InvoicesInvoiceIdPublishMutationKey() {
  return ['v2', '/v2/invoices/{invoice_id}/publish', 'POST'] as const
}

export function getPostV2InvoicesInvoiceIdPublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.invoices>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2InvoicesInvoiceIdPublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.invoices(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2InvoicesInvoiceIdPublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.invoices>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['publish']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.invoices>['publish']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2InvoicesInvoiceIdPublishMutationOptions<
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

export function getV2LaborBreakTypesQueryKey(
  options?: Parameters<(typeof client.v2.labor)['break-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/labor/break-types', keyArgs] as const
}

export function getV2LaborBreakTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.labor)['break-types']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LaborBreakTypesQueryKey>
  >({
    queryKey: getV2LaborBreakTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.labor['break-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LaborBreakTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborBreakTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['break-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LaborBreakTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LaborBreakTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborBreakTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['break-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LaborBreakTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2LaborBreakTypesMutationKey() {
  return ['v2', '/v2/labor/break-types', 'POST'] as const
}

export function getPostV2LaborBreakTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['break-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.labor)['break-types']['post']>[0]
      options?: Parameters<(typeof client.v2.labor)['break-types']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LaborBreakTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.labor['break-types'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LaborBreakTypes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['break-types']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.labor)['break-types']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.labor)['break-types']['post']>[0]
          options?: Parameters<(typeof client.v2.labor)['break-types']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LaborBreakTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LaborBreakTypesIdQueryKey(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
) {
  return ['v2', '/v2/labor/break-types/{id}', params] as const
}

export function getV2LaborBreakTypesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LaborBreakTypesIdQueryKey>
  >({
    queryKey: getV2LaborBreakTypesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.labor['break-types'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LaborBreakTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborBreakTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LaborBreakTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LaborBreakTypesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborBreakTypesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LaborBreakTypesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2LaborBreakTypesIdMutationKey() {
  return ['v2', '/v2/labor/break-types/{id}', 'PUT'] as const
}

export function getPutV2LaborBreakTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.labor)['break-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2LaborBreakTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.labor['break-types'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2LaborBreakTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2LaborBreakTypesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2LaborBreakTypesIdMutationKey() {
  return ['v2', '/v2/labor/break-types/{id}', 'DELETE'] as const
}

export function getDeleteV2LaborBreakTypesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.labor)['break-types']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2LaborBreakTypesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.labor['break-types'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2LaborBreakTypesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.labor)['break-types']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2LaborBreakTypesIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2LaborEmployeeWagesQueryKey(
  options?: Parameters<(typeof client.v2.labor)['employee-wages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/labor/employee-wages', keyArgs] as const
}

export function getV2LaborEmployeeWagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.labor)['employee-wages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LaborEmployeeWagesQueryKey>
  >({
    queryKey: getV2LaborEmployeeWagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.labor['employee-wages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LaborEmployeeWages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborEmployeeWagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['employee-wages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LaborEmployeeWagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LaborEmployeeWages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborEmployeeWagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['employee-wages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LaborEmployeeWagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LaborEmployeeWagesIdQueryKey(
  params: Parameters<(typeof client.v2.labor)['employee-wages']>[0],
) {
  return ['v2', '/v2/labor/employee-wages/{id}', params] as const
}

export function getV2LaborEmployeeWagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['employee-wages']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LaborEmployeeWagesIdQueryKey>
  >({
    queryKey: getV2LaborEmployeeWagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.labor['employee-wages'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LaborEmployeeWagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['employee-wages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborEmployeeWagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LaborEmployeeWagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LaborEmployeeWagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['employee-wages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborEmployeeWagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LaborEmployeeWagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2LaborShiftsMutationKey() {
  return ['v2', '/v2/labor/shifts', 'POST'] as const
}

export function getPostV2LaborShiftsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.labor.shifts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.labor.shifts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.labor.shifts.post>[0]
      options?: Parameters<typeof client.v2.labor.shifts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LaborShiftsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.labor.shifts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LaborShifts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.labor.shifts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.labor.shifts.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.labor.shifts.post>[0]
          options?: Parameters<typeof client.v2.labor.shifts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LaborShiftsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2LaborShiftsSearchMutationKey() {
  return ['v2', '/v2/labor/shifts/search', 'POST'] as const
}

export function getPostV2LaborShiftsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.labor.shifts.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.labor.shifts.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.labor.shifts.search.post>[0]
      options?: Parameters<typeof client.v2.labor.shifts.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LaborShiftsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.labor.shifts.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LaborShiftsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.labor.shifts.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.labor.shifts.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.labor.shifts.search.post>[0]
          options?: Parameters<typeof client.v2.labor.shifts.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LaborShiftsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LaborShiftsIdQueryKey(params: Parameters<typeof client.v2.labor.shifts>[0]) {
  return ['v2', '/v2/labor/shifts/{id}', params] as const
}

export function getV2LaborShiftsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.labor.shifts>[0],
  options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LaborShiftsIdQueryKey>
  >({
    queryKey: getV2LaborShiftsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.labor
        .shifts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LaborShiftsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.labor.shifts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborShiftsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LaborShiftsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LaborShiftsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.labor.shifts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborShiftsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LaborShiftsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2LaborShiftsIdMutationKey() {
  return ['v2', '/v2/labor/shifts/{id}', 'PUT'] as const
}

export function getPutV2LaborShiftsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.labor.shifts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2LaborShiftsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.labor.shifts(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2LaborShiftsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.labor.shifts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2LaborShiftsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2LaborShiftsIdMutationKey() {
  return ['v2', '/v2/labor/shifts/{id}', 'DELETE'] as const
}

export function getDeleteV2LaborShiftsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.labor.shifts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2LaborShiftsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.labor.shifts(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2LaborShiftsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.labor.shifts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2LaborShiftsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LaborTeamMemberWagesQueryKey(
  options?: Parameters<(typeof client.v2.labor)['team-member-wages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/labor/team-member-wages', keyArgs] as const
}

export function getV2LaborTeamMemberWagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.labor)['team-member-wages']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LaborTeamMemberWagesQueryKey>
  >({
    queryKey: getV2LaborTeamMemberWagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.labor['team-member-wages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LaborTeamMemberWages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborTeamMemberWagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['team-member-wages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LaborTeamMemberWagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LaborTeamMemberWages<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborTeamMemberWagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['team-member-wages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LaborTeamMemberWagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LaborTeamMemberWagesIdQueryKey(
  params: Parameters<(typeof client.v2.labor)['team-member-wages']>[0],
) {
  return ['v2', '/v2/labor/team-member-wages/{id}', params] as const
}

export function getV2LaborTeamMemberWagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['team-member-wages']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LaborTeamMemberWagesIdQueryKey>
  >({
    queryKey: getV2LaborTeamMemberWagesIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.labor['team-member-wages'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LaborTeamMemberWagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['team-member-wages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborTeamMemberWagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LaborTeamMemberWagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LaborTeamMemberWagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.labor)['team-member-wages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborTeamMemberWagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LaborTeamMemberWagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LaborWorkweekConfigsQueryKey(
  options?: Parameters<(typeof client.v2.labor)['workweek-configs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/labor/workweek-configs', keyArgs] as const
}

export function getV2LaborWorkweekConfigsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v2.labor)['workweek-configs']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LaborWorkweekConfigsQueryKey>
  >({
    queryKey: getV2LaborWorkweekConfigsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.labor['workweek-configs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LaborWorkweekConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborWorkweekConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['workweek-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LaborWorkweekConfigsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LaborWorkweekConfigs<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LaborWorkweekConfigsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['workweek-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LaborWorkweekConfigsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2LaborWorkweekConfigsIdMutationKey() {
  return ['v2', '/v2/labor/workweek-configs/{id}', 'PUT'] as const
}

export function getPutV2LaborWorkweekConfigsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2.labor)['workweek-configs']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2LaborWorkweekConfigsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.labor['workweek-configs'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2LaborWorkweekConfigsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2.labor)['workweek-configs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2.labor)['workweek-configs']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2LaborWorkweekConfigsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2LocationsQueryKey() {
  return ['v2', '/v2/locations'] as const
}

export function getV2LocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.locations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsQueryKey>
  >({
    queryKey: getV2LocationsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2LocationsMutationKey() {
  return ['v2', '/v2/locations', 'POST'] as const
}

export function getPostV2LocationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.locations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.locations.post>[0]
      options?: Parameters<typeof client.v2.locations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Locations<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.locations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.locations.post>[0]
          options?: Parameters<typeof client.v2.locations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LocationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LocationsLocationIdQueryKey(
  params: Parameters<typeof client.v2.locations>[0],
) {
  return ['v2', '/v2/locations/{location_id}', params] as const
}

export function getV2LocationsLocationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsLocationIdQueryKey>
  >({
    queryKey: getV2LocationsLocationIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .locations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LocationsLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LocationsLocationIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2LocationsLocationIdMutationKey() {
  return ['v2', '/v2/locations/{location_id}', 'PUT'] as const
}

export function getPutV2LocationsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.locations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.locations>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.locations>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.locations>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2LocationsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.locations(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2LocationsLocationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.locations>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.locations>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2LocationsLocationIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2LocationsLocationIdCheckoutsMutationKey() {
  return ['v2', '/v2/locations/{location_id}/checkouts', 'POST'] as const
}

export function getPostV2LocationsLocationIdCheckoutsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['checkouts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.locations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.locations>['checkouts']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LocationsLocationIdCheckoutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.locations(params).checkouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LocationsLocationIdCheckouts<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['checkouts']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['checkouts']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.locations>['checkouts']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LocationsLocationIdCheckoutsMutationOptions<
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

export function getV2LocationsLocationIdRefundsQueryKey(
  params: Parameters<typeof client.v2.locations>[0],
  options?: Parameters<ReturnType<typeof client.v2.locations>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations/{location_id}/refunds', params, keyArgs] as const
}

export function getV2LocationsLocationIdRefundsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: Parameters<ReturnType<typeof client.v2.locations>['refunds']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsLocationIdRefundsQueryKey>
  >({
    queryKey: getV2LocationsLocationIdRefundsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .locations(params)
        .refunds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LocationsLocationIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdRefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.locations>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LocationsLocationIdRefundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LocationsLocationIdRefunds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdRefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.locations>['refunds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LocationsLocationIdRefundsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2LocationsLocationIdTransactionsQueryKey(
  params: Parameters<typeof client.v2.locations>[0],
  options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations/{location_id}/transactions', params, keyArgs] as const
}

export function getV2LocationsLocationIdTransactionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsLocationIdTransactionsQueryKey>
  >({
    queryKey: getV2LocationsLocationIdTransactionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .locations(params)
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LocationsLocationIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LocationsLocationIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LocationsLocationIdTransactions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdTransactionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LocationsLocationIdTransactionsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2LocationsLocationIdTransactionsMutationKey() {
  return ['v2', '/v2/locations/{location_id}/transactions', 'POST'] as const
}

export function getPostV2LocationsLocationIdTransactionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.locations>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LocationsLocationIdTransactionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.locations(params).transactions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LocationsLocationIdTransactions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.locations>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LocationsLocationIdTransactionsMutationOptions<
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

export function getV2LocationsLocationIdTransactionsTransactionIdQueryKey(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
) {
  return [
    'v2',
    '/v2/locations/{location_id}/transactions/{transaction_id}',
    params,
    params2,
  ] as const
}

export function getV2LocationsLocationIdTransactionsTransactionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LocationsLocationIdTransactionsTransactionIdQueryKey>
  >({
    queryKey: getV2LocationsLocationIdTransactionsTransactionIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .locations(params)
        .transactions(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LocationsLocationIdTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LocationsLocationIdTransactionsTransactionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LocationsLocationIdTransactionsTransactionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LocationsLocationIdTransactionsTransactionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LocationsLocationIdTransactionsTransactionIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2LocationsLocationIdTransactionsTransactionIdCaptureMutationKey() {
  return [
    'v2',
    '/v2/locations/{location_id}/transactions/{transaction_id}/capture',
    'POST',
  ] as const
}

export function getPostV2LocationsLocationIdTransactionsTransactionIdCaptureMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LocationsLocationIdTransactionsTransactionIdCaptureMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .locations(params)
        .transactions(params2)
        .capture.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LocationsLocationIdTransactionsTransactionIdCapture<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['capture']['post']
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
    getPostV2LocationsLocationIdTransactionsTransactionIdCaptureMutationOptions<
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

export function getPostV2LocationsLocationIdTransactionsTransactionIdRefundMutationKey() {
  return ['v2', '/v2/locations/{location_id}/transactions/{transaction_id}/refund', 'POST'] as const
}

export function getPostV2LocationsLocationIdTransactionsTransactionIdRefundMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LocationsLocationIdTransactionsTransactionIdRefundMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .locations(params)
        .transactions(params2)
        .refund.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LocationsLocationIdTransactionsTransactionIdRefund<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['refund']['post']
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
    getPostV2LocationsLocationIdTransactionsTransactionIdRefundMutationOptions<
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

export function getPostV2LocationsLocationIdTransactionsTransactionIdVoidMutationKey() {
  return ['v2', '/v2/locations/{location_id}/transactions/{transaction_id}/void', 'POST'] as const
}

export function getPostV2LocationsLocationIdTransactionsTransactionIdVoidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LocationsLocationIdTransactionsTransactionIdVoidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .locations(params)
        .transactions(params2)
        .void.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LocationsLocationIdTransactionsTransactionIdVoid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.locations>[0],
  params2: Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['void']['post']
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
  const mutationDefaults = getPostV2LocationsLocationIdTransactionsTransactionIdVoidMutationOptions<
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

export function getPostV2LoyaltyAccountsMutationKey() {
  return ['v2', '/v2/loyalty/accounts', 'POST'] as const
}

export function getPostV2LoyaltyAccountsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.loyalty.accounts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.loyalty.accounts.post>[0]
      options?: Parameters<typeof client.v2.loyalty.accounts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoyaltyAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty.accounts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoyaltyAccounts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.accounts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.loyalty.accounts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.loyalty.accounts.post>[0]
          options?: Parameters<typeof client.v2.loyalty.accounts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LoyaltyAccountsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2LoyaltyAccountsSearchMutationKey() {
  return ['v2', '/v2/loyalty/accounts/search', 'POST'] as const
}

export function getPostV2LoyaltyAccountsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.loyalty.accounts.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.loyalty.accounts.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.loyalty.accounts.search.post>[0]
      options?: Parameters<typeof client.v2.loyalty.accounts.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoyaltyAccountsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty.accounts.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoyaltyAccountsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.loyalty.accounts.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.loyalty.accounts.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.loyalty.accounts.search.post>[0]
          options?: Parameters<typeof client.v2.loyalty.accounts.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LoyaltyAccountsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LoyaltyAccountsAccountIdQueryKey(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
) {
  return ['v2', '/v2/loyalty/accounts/{account_id}', params] as const
}

export function getV2LoyaltyAccountsAccountIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
  options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LoyaltyAccountsAccountIdQueryKey>
  >({
    queryKey: getV2LoyaltyAccountsAccountIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.loyalty
        .accounts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LoyaltyAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoyaltyAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LoyaltyAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LoyaltyAccountsAccountId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoyaltyAccountsAccountIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LoyaltyAccountsAccountIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2LoyaltyAccountsAccountIdAccumulateMutationKey() {
  return ['v2', '/v2/loyalty/accounts/{account_id}/accumulate', 'POST'] as const
}

export function getPostV2LoyaltyAccountsAccountIdAccumulateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.loyalty.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoyaltyAccountsAccountIdAccumulateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty
        .accounts(params)
        .accumulate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoyaltyAccountsAccountIdAccumulate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']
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
  const mutationDefaults = getPostV2LoyaltyAccountsAccountIdAccumulateMutationOptions<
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

export function getPostV2LoyaltyAccountsAccountIdAdjustMutationKey() {
  return ['v2', '/v2/loyalty/accounts/{account_id}/adjust', 'POST'] as const
}

export function getPostV2LoyaltyAccountsAccountIdAdjustMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.loyalty.accounts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoyaltyAccountsAccountIdAdjustMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty.accounts(params).adjust.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoyaltyAccountsAccountIdAdjust<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.loyalty.accounts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['adjust']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LoyaltyAccountsAccountIdAdjustMutationOptions<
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

export function getPostV2LoyaltyEventsSearchMutationKey() {
  return ['v2', '/v2/loyalty/events/search', 'POST'] as const
}

export function getPostV2LoyaltyEventsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.events.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.loyalty.events.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.loyalty.events.search.post>[0]
      options?: Parameters<typeof client.v2.loyalty.events.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoyaltyEventsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty.events.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoyaltyEventsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.events.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.loyalty.events.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.loyalty.events.search.post>[0]
          options?: Parameters<typeof client.v2.loyalty.events.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LoyaltyEventsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LoyaltyProgramsQueryKey() {
  return ['v2', '/v2/loyalty/programs'] as const
}

export function getV2LoyaltyProgramsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.loyalty.programs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2LoyaltyProgramsQueryKey>
  >({
    queryKey: getV2LoyaltyProgramsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.loyalty.programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2LoyaltyPrograms<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoyaltyProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.loyalty.programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2LoyaltyProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2LoyaltyPrograms<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoyaltyProgramsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.loyalty.programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2LoyaltyProgramsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2LoyaltyProgramsProgramIdQueryKey(
  params: Parameters<typeof client.v2.loyalty.programs>[0],
) {
  return ['v2', '/v2/loyalty/programs/{program_id}', params] as const
}

export function getV2LoyaltyProgramsProgramIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.programs>[0],
  options?: Parameters<ReturnType<typeof client.v2.loyalty.programs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LoyaltyProgramsProgramIdQueryKey>
  >({
    queryKey: getV2LoyaltyProgramsProgramIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.loyalty
        .programs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LoyaltyProgramsProgramId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.programs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoyaltyProgramsProgramIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.loyalty.programs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LoyaltyProgramsProgramIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LoyaltyProgramsProgramId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.programs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoyaltyProgramsProgramIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.loyalty.programs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LoyaltyProgramsProgramIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2LoyaltyProgramsProgramIdCalculateMutationKey() {
  return ['v2', '/v2/loyalty/programs/{program_id}/calculate', 'POST'] as const
}

export function getPostV2LoyaltyProgramsProgramIdCalculateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.loyalty.programs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoyaltyProgramsProgramIdCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty.programs(params).calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoyaltyProgramsProgramIdCalculate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.loyalty.programs>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.loyalty.programs>['calculate']['post']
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
  const mutationDefaults = getPostV2LoyaltyProgramsProgramIdCalculateMutationOptions<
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

export function getPostV2LoyaltyRewardsMutationKey() {
  return ['v2', '/v2/loyalty/rewards', 'POST'] as const
}

export function getPostV2LoyaltyRewardsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.rewards.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.loyalty.rewards.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.loyalty.rewards.post>[0]
      options?: Parameters<typeof client.v2.loyalty.rewards.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoyaltyRewardsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty.rewards.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoyaltyRewards<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.loyalty.rewards.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.loyalty.rewards.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.loyalty.rewards.post>[0]
          options?: Parameters<typeof client.v2.loyalty.rewards.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LoyaltyRewardsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2LoyaltyRewardsSearchMutationKey() {
  return ['v2', '/v2/loyalty/rewards/search', 'POST'] as const
}

export function getPostV2LoyaltyRewardsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.loyalty.rewards.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.loyalty.rewards.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.loyalty.rewards.search.post>[0]
      options?: Parameters<typeof client.v2.loyalty.rewards.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoyaltyRewardsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty.rewards.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoyaltyRewardsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.loyalty.rewards.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.loyalty.rewards.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.loyalty.rewards.search.post>[0]
          options?: Parameters<typeof client.v2.loyalty.rewards.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LoyaltyRewardsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2LoyaltyRewardsRewardIdQueryKey(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
) {
  return ['v2', '/v2/loyalty/rewards/{reward_id}', params] as const
}

export function getV2LoyaltyRewardsRewardIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
  options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2LoyaltyRewardsRewardIdQueryKey>
  >({
    queryKey: getV2LoyaltyRewardsRewardIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.loyalty
        .rewards(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2LoyaltyRewardsRewardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoyaltyRewardsRewardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2LoyaltyRewardsRewardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2LoyaltyRewardsRewardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2LoyaltyRewardsRewardIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2LoyaltyRewardsRewardIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteV2LoyaltyRewardsRewardIdMutationKey() {
  return ['v2', '/v2/loyalty/rewards/{reward_id}', 'DELETE'] as const
}

export function getDeleteV2LoyaltyRewardsRewardIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.loyalty.rewards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2LoyaltyRewardsRewardIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty.rewards(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2LoyaltyRewardsRewardId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2LoyaltyRewardsRewardIdMutationOptions<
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

export function getPostV2LoyaltyRewardsRewardIdRedeemMutationKey() {
  return ['v2', '/v2/loyalty/rewards/{reward_id}/redeem', 'POST'] as const
}

export function getPostV2LoyaltyRewardsRewardIdRedeemMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.loyalty.rewards>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2LoyaltyRewardsRewardIdRedeemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.loyalty.rewards(params).redeem.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2LoyaltyRewardsRewardIdRedeem<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.loyalty.rewards>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['redeem']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2LoyaltyRewardsRewardIdRedeemMutationOptions<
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

export function getV2MerchantsQueryKey(options?: Parameters<typeof client.v2.merchants.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/merchants', keyArgs] as const
}

export function getV2MerchantsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.merchants.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.merchants.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2MerchantsQueryKey>
  >({
    queryKey: getV2MerchantsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.merchants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Merchants<
  TData = Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.merchants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MerchantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.merchants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2MerchantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Merchants<
  TData = Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.merchants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2MerchantsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.merchants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2MerchantsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2MerchantsMerchantIdQueryKey(
  params: Parameters<typeof client.v2.merchants>[0],
) {
  return ['v2', '/v2/merchants/{merchant_id}', params] as const
}

export function getV2MerchantsMerchantIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.merchants>[0],
  options?: Parameters<ReturnType<typeof client.v2.merchants>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2MerchantsMerchantIdQueryKey>
  >({
    queryKey: getV2MerchantsMerchantIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .merchants(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2MerchantsMerchantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.merchants>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MerchantsMerchantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.merchants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2MerchantsMerchantIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2MerchantsMerchantId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.merchants>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2MerchantsMerchantIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.merchants>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2MerchantsMerchantIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2OrdersMutationKey() {
  return ['v2', '/v2/orders', 'POST'] as const
}

export function getPostV2OrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.orders.post>[0]
      options?: Parameters<typeof client.v2.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Orders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.orders.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.orders.post>[0]
          options?: Parameters<typeof client.v2.orders.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OrdersBatchRetrieveMutationKey() {
  return ['v2', '/v2/orders/batch-retrieve', 'POST'] as const
}

export function getPostV2OrdersBatchRetrieveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.orders)['batch-retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.orders)['batch-retrieve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[0]
      options?: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OrdersBatchRetrieveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders['batch-retrieve'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OrdersBatchRetrieve<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.orders)['batch-retrieve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2.orders)['batch-retrieve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[0]
          options?: Parameters<(typeof client.v2.orders)['batch-retrieve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OrdersBatchRetrieveMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OrdersCalculateMutationKey() {
  return ['v2', '/v2/orders/calculate', 'POST'] as const
}

export function getPostV2OrdersCalculateMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.orders.calculate.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.orders.calculate.post>[0]
      options?: Parameters<typeof client.v2.orders.calculate.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OrdersCalculateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders.calculate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OrdersCalculate<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.calculate.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.orders.calculate.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.orders.calculate.post>[0]
          options?: Parameters<typeof client.v2.orders.calculate.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OrdersCalculateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OrdersSearchMutationKey() {
  return ['v2', '/v2/orders/search', 'POST'] as const
}

export function getPostV2OrdersSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.orders.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.orders.search.post>[0]
      options?: Parameters<typeof client.v2.orders.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OrdersSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OrdersSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.orders.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.orders.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.orders.search.post>[0]
          options?: Parameters<typeof client.v2.orders.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OrdersSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2OrdersOrderIdQueryKey(params: Parameters<typeof client.v2.orders>[0]) {
  return ['v2', '/v2/orders/{order_id}', params] as const
}

export function getV2OrdersOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2OrdersOrderIdQueryKey>
  >({
    queryKey: getV2OrdersOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .orders(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2OrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2OrdersOrderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2OrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2OrdersOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2OrdersOrderIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV2OrdersOrderIdMutationKey() {
  return ['v2', '/v2/orders/{order_id}', 'PUT'] as const
}

export function getPutV2OrdersOrderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.orders>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.orders>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.orders>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2OrdersOrderIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2OrdersOrderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.orders>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.orders>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.orders>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2OrdersOrderIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2OrdersOrderIdPayMutationKey() {
  return ['v2', '/v2/orders/{order_id}/pay', 'POST'] as const
}

export function getPostV2OrdersOrderIdPayMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['pay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.orders>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.orders>['pay']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OrdersOrderIdPayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.orders(params).pay.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OrdersOrderIdPay<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['pay']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.orders>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.orders>['pay']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.orders>['pay']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2OrdersOrderIdPayMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PaymentsQueryKey(options?: Parameters<typeof client.v2.payments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/payments', keyArgs] as const
}

export function getV2PaymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.payments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsQueryKey>
  >({
    queryKey: getV2PaymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2PaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2PaymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2PaymentsMutationKey() {
  return ['v2', '/v2/payments', 'POST'] as const
}

export function getPostV2PaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.payments.post>[0]
      options?: Parameters<typeof client.v2.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Payments<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.payments.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.payments.post>[0]
          options?: Parameters<typeof client.v2.payments.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2PaymentsCancelMutationKey() {
  return ['v2', '/v2/payments/cancel', 'POST'] as const
}

export function getPostV2PaymentsCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.payments.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.payments.cancel.post>[0]
      options?: Parameters<typeof client.v2.payments.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.payments.cancel.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.payments.cancel.post>[0]
          options?: Parameters<typeof client.v2.payments.cancel.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PaymentsCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2PaymentsPaymentIdQueryKey(params: Parameters<typeof client.v2.payments>[0]) {
  return ['v2', '/v2/payments/{payment_id}', params] as const
}

export function getV2PaymentsPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2PaymentsPaymentIdQueryKey>
  >({
    queryKey: getV2PaymentsPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .payments(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2PaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2PaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2PaymentsPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2PaymentsPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2PaymentsPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2PaymentsPaymentIdMutationKey() {
  return ['v2', '/v2/payments/{payment_id}', 'PUT'] as const
}

export function getPutV2PaymentsPaymentIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.payments>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2PaymentsPaymentIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2PaymentsPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.payments>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.payments>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2PaymentsPaymentIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2PaymentsPaymentIdCancelMutationKey() {
  return ['v2', '/v2/payments/{payment_id}/cancel', 'POST'] as const
}

export function getPostV2PaymentsPaymentIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsPaymentIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsPaymentIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.payments>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PaymentsPaymentIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2PaymentsPaymentIdCompleteMutationKey() {
  return ['v2', '/v2/payments/{payment_id}/complete', 'POST'] as const
}

export function getPostV2PaymentsPaymentIdCompleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.payments>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.payments>['complete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2PaymentsPaymentIdCompleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.payments(params).complete.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2PaymentsPaymentIdComplete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.payments>['complete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.payments>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.payments>['complete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.payments>['complete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2PaymentsPaymentIdCompleteMutationOptions<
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

export function getV2RefundsQueryKey(options?: Parameters<typeof client.v2.refunds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/refunds', keyArgs] as const
}

export function getV2RefundsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.refunds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2RefundsQueryKey>
  >({
    queryKey: getV2RefundsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.refunds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Refunds<
  TData = Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2RefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.refunds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2RefundsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Refunds<
  TData = Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2RefundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.refunds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2RefundsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2RefundsMutationKey() {
  return ['v2', '/v2/refunds', 'POST'] as const
}

export function getPostV2RefundsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.refunds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.refunds.post>[0]
      options?: Parameters<typeof client.v2.refunds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2RefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Refunds<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.refunds.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.refunds.post>[0]
          options?: Parameters<typeof client.v2.refunds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2RefundsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2RefundsRefundIdQueryKey(params: Parameters<typeof client.v2.refunds>[0]) {
  return ['v2', '/v2/refunds/{refund_id}', params] as const
}

export function getV2RefundsRefundIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.refunds>[0],
  options?: Parameters<ReturnType<typeof client.v2.refunds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2RefundsRefundIdQueryKey>
  >({
    queryKey: getV2RefundsRefundIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .refunds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2RefundsRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.refunds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RefundsRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.refunds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2RefundsRefundIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2RefundsRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.refunds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2RefundsRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.refunds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2RefundsRefundIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SitesQueryKey() {
  return ['v2', '/v2/sites'] as const
}

export function getV2SitesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sites.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.sites.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SitesQueryKey>
  >({
    queryKey: getV2SitesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Sites<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Sites<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SitesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SitesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SitesSiteIdSnippetQueryKey(params: Parameters<typeof client.v2.sites>[0]) {
  return ['v2', '/v2/sites/{site_id}/snippet', params] as const
}

export function getV2SitesSiteIdSnippetQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sites>[0],
  options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SitesSiteIdSnippetQueryKey>
  >({
    queryKey: getV2SitesSiteIdSnippetQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .sites(params)
        .snippet.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SitesSiteIdSnippet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sites>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SitesSiteIdSnippetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SitesSiteIdSnippetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SitesSiteIdSnippet<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.sites>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SitesSiteIdSnippetQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SitesSiteIdSnippetQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2SitesSiteIdSnippetMutationKey() {
  return ['v2', '/v2/sites/{site_id}/snippet', 'POST'] as const
}

export function getPostV2SitesSiteIdSnippetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SitesSiteIdSnippetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.sites(params).snippet.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SitesSiteIdSnippet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SitesSiteIdSnippetMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2SitesSiteIdSnippetMutationKey() {
  return ['v2', '/v2/sites/{site_id}/snippet', 'DELETE'] as const
}

export function getDeleteV2SitesSiteIdSnippetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.sites>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SitesSiteIdSnippetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.sites(params).snippet.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SitesSiteIdSnippet<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.sites>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2SitesSiteIdSnippetMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2SubscriptionsMutationKey() {
  return ['v2', '/v2/subscriptions', 'POST'] as const
}

export function getPostV2SubscriptionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.subscriptions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.subscriptions.post>[0]
      options?: Parameters<typeof client.v2.subscriptions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.subscriptions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Subscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.subscriptions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.subscriptions.post>[0]
          options?: Parameters<typeof client.v2.subscriptions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SubscriptionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2SubscriptionsSearchMutationKey() {
  return ['v2', '/v2/subscriptions/search', 'POST'] as const
}

export function getPostV2SubscriptionsSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.subscriptions.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.subscriptions.search.post>[0]
      options?: Parameters<typeof client.v2.subscriptions.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SubscriptionsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.subscriptions.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SubscriptionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.subscriptions.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.subscriptions.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.subscriptions.search.post>[0]
          options?: Parameters<typeof client.v2.subscriptions.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SubscriptionsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2SubscriptionsSubscriptionIdQueryKey(
  params: Parameters<typeof client.v2.subscriptions>[0],
) {
  return ['v2', '/v2/subscriptions/{subscription_id}', params] as const
}

export function getV2SubscriptionsSubscriptionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v2.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SubscriptionsSubscriptionIdQueryKey>
  >({
    queryKey: getV2SubscriptionsSubscriptionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SubscriptionsSubscriptionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SubscriptionsSubscriptionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.subscriptions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SubscriptionsSubscriptionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2SubscriptionsSubscriptionIdMutationKey() {
  return ['v2', '/v2/subscriptions/{subscription_id}', 'PUT'] as const
}

export function getPutV2SubscriptionsSubscriptionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2SubscriptionsSubscriptionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.subscriptions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2SubscriptionsSubscriptionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v2.subscriptions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2SubscriptionsSubscriptionIdMutationOptions<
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

export function getPostV2SubscriptionsSubscriptionIdCancelMutationKey() {
  return ['v2', '/v2/subscriptions/{subscription_id}/cancel', 'POST'] as const
}

export function getPostV2SubscriptionsSubscriptionIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SubscriptionsSubscriptionIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.subscriptions(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SubscriptionsSubscriptionIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.subscriptions>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SubscriptionsSubscriptionIdCancelMutationOptions<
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

export function getV2SubscriptionsSubscriptionIdEventsQueryKey(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v2.subscriptions>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/subscriptions/{subscription_id}/events', params, keyArgs] as const
}

export function getV2SubscriptionsSubscriptionIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v2.subscriptions>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2SubscriptionsSubscriptionIdEventsQueryKey>
  >({
    queryKey: getV2SubscriptionsSubscriptionIdEventsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .subscriptions(params)
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SubscriptionsSubscriptionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SubscriptionsSubscriptionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.subscriptions>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2SubscriptionsSubscriptionIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2SubscriptionsSubscriptionIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SubscriptionsSubscriptionIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.subscriptions>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2SubscriptionsSubscriptionIdEventsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2SubscriptionsSubscriptionIdResumeMutationKey() {
  return ['v2', '/v2/subscriptions/{subscription_id}/resume', 'POST'] as const
}

export function getPostV2SubscriptionsSubscriptionIdResumeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['resume']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SubscriptionsSubscriptionIdResumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.subscriptions(params).resume.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SubscriptionsSubscriptionIdResume<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['resume']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.subscriptions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['resume']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.subscriptions>['resume']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2SubscriptionsSubscriptionIdResumeMutationOptions<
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

export function getPostV2TeamMembersMutationKey() {
  return ['v2', '/v2/team-members', 'POST'] as const
}

export function getPostV2TeamMembersMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['team-members']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['team-members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['team-members']['post']>[0]
      options?: Parameters<(typeof client.v2)['team-members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TeamMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['team-members'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TeamMembers<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['team-members']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['team-members']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['team-members']['post']>[0]
          options?: Parameters<(typeof client.v2)['team-members']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TeamMembersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2TeamMembersBulkCreateMutationKey() {
  return ['v2', '/v2/team-members/bulk-create', 'POST'] as const
}

export function getPostV2TeamMembersBulkCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-create']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[0]
      options?: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TeamMembersBulkCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['team-members']['bulk-create'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TeamMembersBulkCreate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-create']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-create']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[0]
          options?: Parameters<(typeof client.v2)['team-members']['bulk-create']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TeamMembersBulkCreateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2TeamMembersBulkUpdateMutationKey() {
  return ['v2', '/v2/team-members/bulk-update', 'POST'] as const
}

export function getPostV2TeamMembersBulkUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-update']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[0]
      options?: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TeamMembersBulkUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['team-members']['bulk-update'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TeamMembersBulkUpdate<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-update']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['team-members']['bulk-update']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[0]
          options?: Parameters<(typeof client.v2)['team-members']['bulk-update']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TeamMembersBulkUpdateMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2TeamMembersSearchMutationKey() {
  return ['v2', '/v2/team-members/search', 'POST'] as const
}

export function getPostV2TeamMembersSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['team-members']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['team-members']['search']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2)['team-members']['search']['post']>[0]
      options?: Parameters<(typeof client.v2)['team-members']['search']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TeamMembersSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['team-members'].search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TeamMembersSearch<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['team-members']['search']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v2)['team-members']['search']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.v2)['team-members']['search']['post']>[0]
          options?: Parameters<(typeof client.v2)['team-members']['search']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TeamMembersSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TeamMembersTeamMemberIdQueryKey(
  params: Parameters<(typeof client.v2)['team-members']>[0],
) {
  return ['v2', '/v2/team-members/{team_member_id}', params] as const
}

export function getV2TeamMembersTeamMemberIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TeamMembersTeamMemberIdQueryKey>
  >({
    queryKey: getV2TeamMembersTeamMemberIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['team-members'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2TeamMembersTeamMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamMembersTeamMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TeamMembersTeamMemberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TeamMembersTeamMemberId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamMembersTeamMemberIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TeamMembersTeamMemberIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2TeamMembersTeamMemberIdMutationKey() {
  return ['v2', '/v2/team-members/{team_member_id}', 'PUT'] as const
}

export function getPutV2TeamMembersTeamMemberIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['team-members']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2TeamMembersTeamMemberIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['team-members'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2TeamMembersTeamMemberId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV2TeamMembersTeamMemberIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2TeamMembersTeamMemberIdWageSettingQueryKey(
  params: Parameters<(typeof client.v2)['team-members']>[0],
) {
  return ['v2', '/v2/team-members/{team_member_id}/wage-setting', params] as const
}

export function getV2TeamMembersTeamMemberIdWageSettingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TeamMembersTeamMemberIdWageSettingQueryKey>
  >({
    queryKey: getV2TeamMembersTeamMemberIdWageSettingQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2['team-members'](params)['wage-setting'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2TeamMembersTeamMemberIdWageSetting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamMembersTeamMemberIdWageSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TeamMembersTeamMemberIdWageSettingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TeamMembersTeamMemberIdWageSetting<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TeamMembersTeamMemberIdWageSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TeamMembersTeamMemberIdWageSettingQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutV2TeamMembersTeamMemberIdWageSettingMutationKey() {
  return ['v2', '/v2/team-members/{team_member_id}/wage-setting', 'PUT'] as const
}

export function getPutV2TeamMembersTeamMemberIdWageSettingMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v2)['team-members']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV2TeamMembersTeamMemberIdWageSettingMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2['team-members'](params)['wage-setting'].put(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePutV2TeamMembersTeamMemberIdWageSetting<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v2)['team-members']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>[0]
          options?: Parameters<
            ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']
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
  const mutationDefaults = getPutV2TeamMembersTeamMemberIdWageSettingMutationOptions<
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

export function getPostV2TerminalsCheckoutsMutationKey() {
  return ['v2', '/v2/terminals/checkouts', 'POST'] as const
}

export function getPostV2TerminalsCheckoutsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.checkouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.terminals.checkouts.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.terminals.checkouts.post>[0]
      options?: Parameters<typeof client.v2.terminals.checkouts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TerminalsCheckoutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.terminals.checkouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TerminalsCheckouts<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.checkouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.terminals.checkouts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.terminals.checkouts.post>[0]
          options?: Parameters<typeof client.v2.terminals.checkouts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TerminalsCheckoutsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2TerminalsCheckoutsSearchMutationKey() {
  return ['v2', '/v2/terminals/checkouts/search', 'POST'] as const
}

export function getPostV2TerminalsCheckoutsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.terminals.checkouts.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.terminals.checkouts.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.terminals.checkouts.search.post>[0]
      options?: Parameters<typeof client.v2.terminals.checkouts.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TerminalsCheckoutsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.terminals.checkouts.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TerminalsCheckoutsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.terminals.checkouts.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.terminals.checkouts.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.terminals.checkouts.search.post>[0]
          options?: Parameters<typeof client.v2.terminals.checkouts.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TerminalsCheckoutsSearchMutationOptions<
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

export function getV2TerminalsCheckoutsCheckoutIdQueryKey(
  params: Parameters<typeof client.v2.terminals.checkouts>[0],
) {
  return ['v2', '/v2/terminals/checkouts/{checkout_id}', params] as const
}

export function getV2TerminalsCheckoutsCheckoutIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.checkouts>[0],
  options?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TerminalsCheckoutsCheckoutIdQueryKey>
  >({
    queryKey: getV2TerminalsCheckoutsCheckoutIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.terminals
        .checkouts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TerminalsCheckoutsCheckoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.checkouts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsCheckoutsCheckoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TerminalsCheckoutsCheckoutIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TerminalsCheckoutsCheckoutId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.checkouts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsCheckoutsCheckoutIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TerminalsCheckoutsCheckoutIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2TerminalsCheckoutsCheckoutIdCancelMutationKey() {
  return ['v2', '/v2/terminals/checkouts/{checkout_id}/cancel', 'POST'] as const
}

export function getPostV2TerminalsCheckoutsCheckoutIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.terminals.checkouts>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TerminalsCheckoutsCheckoutIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.terminals.checkouts(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TerminalsCheckoutsCheckoutIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.terminals.checkouts>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.v2.terminals.checkouts>['cancel']['post']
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
  const mutationDefaults = getPostV2TerminalsCheckoutsCheckoutIdCancelMutationOptions<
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

export function getPostV2TerminalsRefundsMutationKey() {
  return ['v2', '/v2/terminals/refunds', 'POST'] as const
}

export function getPostV2TerminalsRefundsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.refunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.terminals.refunds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.terminals.refunds.post>[0]
      options?: Parameters<typeof client.v2.terminals.refunds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TerminalsRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.terminals.refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TerminalsRefunds<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.terminals.refunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.terminals.refunds.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.terminals.refunds.post>[0]
          options?: Parameters<typeof client.v2.terminals.refunds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TerminalsRefundsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2TerminalsRefundsSearchMutationKey() {
  return ['v2', '/v2/terminals/refunds/search', 'POST'] as const
}

export function getPostV2TerminalsRefundsSearchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.terminals.refunds.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.terminals.refunds.search.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.terminals.refunds.search.post>[0]
      options?: Parameters<typeof client.v2.terminals.refunds.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TerminalsRefundsSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.terminals.refunds.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TerminalsRefundsSearch<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.terminals.refunds.search.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.terminals.refunds.search.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v2.terminals.refunds.search.post>[0]
          options?: Parameters<typeof client.v2.terminals.refunds.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TerminalsRefundsSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TerminalsRefundsTerminalRefundIdQueryKey(
  params: Parameters<typeof client.v2.terminals.refunds>[0],
) {
  return ['v2', '/v2/terminals/refunds/{terminal_refund_id}', params] as const
}

export function getV2TerminalsRefundsTerminalRefundIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.refunds>[0],
  options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2TerminalsRefundsTerminalRefundIdQueryKey>
  >({
    queryKey: getV2TerminalsRefundsTerminalRefundIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.terminals
        .refunds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2TerminalsRefundsTerminalRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.refunds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsRefundsTerminalRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2TerminalsRefundsTerminalRefundIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2TerminalsRefundsTerminalRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.terminals.refunds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2TerminalsRefundsTerminalRefundIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2TerminalsRefundsTerminalRefundIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2TerminalsRefundsTerminalRefundIdCancelMutationKey() {
  return ['v2', '/v2/terminals/refunds/{terminal_refund_id}/cancel', 'POST'] as const
}

export function getPostV2TerminalsRefundsTerminalRefundIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2.terminals.refunds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2TerminalsRefundsTerminalRefundIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.terminals.refunds(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2TerminalsRefundsTerminalRefundIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2.terminals.refunds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2TerminalsRefundsTerminalRefundIdCancelMutationOptions<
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
