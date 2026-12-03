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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.oauth2.clients>[0]>) {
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
        .clients(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.oauth2.clients>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.revoke.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.revoke.post>[0]
            options?: Parameters<typeof client.oauth2.revoke.post>[1]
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.oauth2.token.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.oauth2.token.post>[0]
            options?: Parameters<typeof client.oauth2.token.post>[1]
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

export function getV1MeEmployeesQueryOptions(
  options?: Parameters<typeof client.v1.me.employees.get>[0],
) {
  return {
    queryKey: getV1MeEmployeesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.me.employees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1MeEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.me.employees.get>>, { error: null }>['data'],
          ReturnType<typeof getV1MeEmployeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MeEmployeesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.me.employees.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.me.employees.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.me.employees.post>[0]
            options?: Parameters<typeof client.v1.me.employees.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.employees>[0]>,
) {
  return ['v1', '/v1/me/employees/{employee_id}', toValue(params)] as const
}

export function getV1MeEmployeesEmployeeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.employees>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.me.employees>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MeEmployeesEmployeeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.me
        .employees(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.me.employees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MeEmployeesEmployeeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1MeEmployeesEmployeeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.me
          .employees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.me.employees>[0]>) {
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
      const { data, error } = await client.v1.me.employees(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.employees>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV1MeRolesQueryOptions(options?: Parameters<typeof client.v1.me.roles.get>[0]) {
  return {
    queryKey: getV1MeRolesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.me.roles.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1MeRoles<
  TData = Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.me.roles.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.me.roles.get>>, { error: null }>['data'],
          ReturnType<typeof getV1MeRolesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.me.roles.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1MeRolesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.me.roles.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.me.roles.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.me.roles.post>[0]
            options?: Parameters<typeof client.v1.me.roles.post>[1]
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

export function getV1MeRolesRoleIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.roles>[0]>,
) {
  return ['v1', '/v1/me/roles/{role_id}', toValue(params)] as const
}

export function getV1MeRolesRoleIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.roles>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.me.roles>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1MeRolesRoleIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.me
        .roles(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.roles>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.me.roles>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1MeRolesRoleIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.me.roles>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1MeRolesRoleIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.me
          .roles(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.me.roles>[0]>) {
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
      const { data, error } = await client.v1.me.roles(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1.me.roles>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/orders', toValue(params), keyArgs] as const
}

export function getV1LocationIdOrdersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LocationIdOrdersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .orders.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['orders']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LocationIdOrdersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['orders']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1LocationIdOrdersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .orders.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LocationIdOrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['orders']>[0]>,
) {
  return ['v1', '/v1/{location_id}/orders/{order_id}', toValue(params), toValue(params2)] as const
}

export function getV1LocationIdOrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['orders']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LocationIdOrdersOrderIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .orders(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['orders']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['orders']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LocationIdOrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1LocationIdOrdersOrderIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .orders(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['orders']>[0]>,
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
      const { data, error } = await client
        .v1(toValue(params))
        .orders(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['orders']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['payments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/payments', toValue(params), keyArgs] as const
}

export function getV1LocationIdPaymentsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['payments']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LocationIdPaymentsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .payments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['payments']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LocationIdPaymentsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1LocationIdPaymentsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .payments.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LocationIdPaymentsPaymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['payments']>[0]>,
) {
  return [
    'v1',
    '/v1/{location_id}/payments/{payment_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1LocationIdPaymentsPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['payments']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LocationIdPaymentsPaymentIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .payments(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['payments']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['payments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LocationIdPaymentsPaymentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1LocationIdPaymentsPaymentIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .payments(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LocationIdRefundsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/refunds', toValue(params), keyArgs] as const
}

export function getV1LocationIdRefundsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['refunds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LocationIdRefundsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .refunds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['refunds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LocationIdRefundsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1LocationIdRefundsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .refunds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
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
      const { data, error } = await client.v1(toValue(params)).refunds.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['settlements']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{location_id}/settlements', toValue(params), keyArgs] as const
}

export function getV1LocationIdSettlementsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['settlements']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LocationIdSettlementsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .settlements.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['settlements']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LocationIdSettlementsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1LocationIdSettlementsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .settlements.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1LocationIdSettlementsSettlementIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['settlements']>[0]>,
) {
  return [
    'v1',
    '/v1/{location_id}/settlements/{settlement_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV1LocationIdSettlementsSettlementIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['settlements']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LocationIdSettlementsSettlementIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .settlements(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1>['settlements']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1>['settlements']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LocationIdSettlementsSettlementIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV1LocationIdSettlementsSettlementIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .settlements(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2BankAccountsQueryOptions(
  options?: Parameters<(typeof client.v2)['bank-accounts']['get']>[0],
) {
  return {
    queryKey: getV2BankAccountsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['bank-accounts'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['bank-accounts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BankAccountsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['bank-accounts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2BankAccountsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['bank-accounts'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2BankAccountsByV1IdV1BankAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0]>,
) {
  return ['v2', '/v2/bank-accounts/by-v1-id/{v1_bank_account_id}', toValue(params)] as const
}

export function getV2BankAccountsByV1IdV1BankAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BankAccountsByV1IdV1BankAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['bank-accounts']
        ['by-v1-id'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['bank-accounts']['by-v1-id']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']['by-v1-id']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BankAccountsByV1IdV1BankAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2BankAccountsByV1IdV1BankAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['bank-accounts']
          ['by-v1-id'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2BankAccountsBankAccountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['bank-accounts']>[0]>,
) {
  return ['v2', '/v2/bank-accounts/{bank_account_id}', toValue(params)] as const
}

export function getV2BankAccountsBankAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['bank-accounts']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['bank-accounts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BankAccountsBankAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['bank-accounts'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['bank-accounts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['bank-accounts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BankAccountsBankAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2BankAccountsBankAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['bank-accounts'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.bookings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.bookings.post>[0]
            options?: Parameters<typeof client.v2.bookings.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2BookingsBusinessBookingProfileQueryOptions(
  options?: Parameters<(typeof client.v2.bookings)['business-booking-profile']['get']>[0],
) {
  return {
    queryKey: getV2BookingsBusinessBookingProfileQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.bookings['business-booking-profile'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.bookings)['business-booking-profile']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BookingsBusinessBookingProfileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getV2BookingsBusinessBookingProfileQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.bookings['business-booking-profile'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getV2BookingsTeamMemberBookingProfilesQueryOptions(
  options?: Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>[0],
) {
  return {
    queryKey: getV2BookingsTeamMemberBookingProfilesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.bookings['team-member-booking-profiles'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BookingsTeamMemberBookingProfilesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getV2BookingsTeamMemberBookingProfilesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.bookings['team-member-booking-profiles'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0]
  >,
) {
  return [
    'v2',
    '/v2/bookings/team-member-booking-profiles/{team_member_id}',
    toValue(params),
  ] as const
}

export function getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.bookings['team-member-booking-profiles'](
        toValue(params),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.v2.bookings)['team-member-booking-profiles']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.v2.bookings)['team-member-booking-profiles']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2BookingsTeamMemberBookingProfilesTeamMemberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.bookings['team-member-booking-profiles'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2BookingsBookingIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.bookings>[0]>,
) {
  return ['v2', '/v2/bookings/{booking_id}', toValue(params)] as const
}

export function getV2BookingsBookingIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.bookings>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.bookings>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2BookingsBookingIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .bookings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.bookings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.bookings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2BookingsBookingIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2BookingsBookingIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .bookings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.bookings>[0]>) {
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
      const { data, error } = await client.v2.bookings(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.bookings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.bookings>[0]>) {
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
      const { data, error } = await client.v2.bookings(toValue(params)).cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.bookings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2CardsQueryOptions(options?: Parameters<typeof client.v2.cards.get>[0]) {
  return {
    queryKey: getV2CardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.cards.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Cards<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cards.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.cards.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.cards.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.cards.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.cards.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.cards.post>[0]
            options?: Parameters<typeof client.v2.cards.post>[1]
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

export function getV2CardsCardIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.cards>[0]>,
) {
  return ['v2', '/v2/cards/{card_id}', toValue(params)] as const
}

export function getV2CardsCardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.cards>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.cards>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CardsCardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .cards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2CardsCardId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.cards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.cards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CardsCardIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.cards>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2CardsCardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .cards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.cards>[0]>) {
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
      const { data, error } = await client.v2.cards(toValue(params)).disable.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.cards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2CashDrawersShiftsQueryOptions(
  options: Parameters<(typeof client.v2)['cash-drawers']['shifts']['get']>[0],
) {
  return {
    queryKey: getV2CashDrawersShiftsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['cash-drawers'].shifts.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['cash-drawers']['shifts']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CashDrawersShiftsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v2)['cash-drawers']['shifts']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CashDrawersShiftsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['cash-drawers'].shifts.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CashDrawersShiftsShiftIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0]>,
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cash-drawers/shifts/{shift_id}', toValue(params), keyArgs] as const
}

export function getV2CashDrawersShiftsShiftIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0]>,
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CashDrawersShiftsShiftIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['cash-drawers']
        .shifts(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CashDrawersShiftsShiftIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CashDrawersShiftsShiftIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['cash-drawers']
          .shifts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CashDrawersShiftsShiftIdEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0]>,
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cash-drawers/shifts/{shift_id}/events', toValue(params), keyArgs] as const
}

export function getV2CashDrawersShiftsShiftIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0]>,
  options: Parameters<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CashDrawersShiftsShiftIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['cash-drawers']
        .shifts(toValue(params))
        .events.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['cash-drawers']['shifts']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['cash-drawers']['shifts']>['events']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CashDrawersShiftsShiftIdEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CashDrawersShiftsShiftIdEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['cash-drawers']
          .shifts(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2CatalogInfoQueryOptions(
  options?: Parameters<typeof client.v2.catalog.info.get>[0],
) {
  return {
    queryKey: getV2CatalogInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.catalog.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CatalogInfo<
  TData = Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.catalog.info.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CatalogInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CatalogInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.catalog.info.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CatalogListQueryKey(
  options?: Parameters<typeof client.v2.catalog.list.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/catalog/list', keyArgs] as const
}

export function getV2CatalogListQueryOptions(
  options?: Parameters<typeof client.v2.catalog.list.get>[0],
) {
  return {
    queryKey: getV2CatalogListQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.catalog.list.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CatalogList<
  TData = Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.list.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.catalog.list.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CatalogListQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.list.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CatalogListQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.catalog.list.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.catalog.object.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.catalog.object.post>[0]
            options?: Parameters<typeof client.v2.catalog.object.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.object>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.catalog.object>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/catalog/object/{object_id}', toValue(params), keyArgs] as const
}

export function getV2CatalogObjectObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.object>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.catalog.object>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CatalogObjectObjectIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.catalog
        .object(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.object>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.catalog.object>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CatalogObjectObjectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CatalogObjectObjectIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.catalog
          .object(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.object>[0]>) {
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
      const { data, error } = await client.v2.catalog.object(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.object>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.catalog.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.catalog.search.post>[0]
            options?: Parameters<typeof client.v2.catalog.search.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.catalog)['update-item-modifier-lists']['post']>[0]
            options?: Parameters<
              (typeof client.v2.catalog)['update-item-modifier-lists']['post']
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2CustomersQueryOptions(
  options?: Parameters<typeof client.v2.customers.get>[0],
) {
  return {
    queryKey: getV2CustomersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Customers<
  TData = Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.customers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.customers.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CustomersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CustomersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customers.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.customers.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.customers.post>[0]
            options?: Parameters<typeof client.v2.customers.post>[1]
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

export function getV2CustomersGroupsQueryOptions(
  options?: Parameters<typeof client.v2.customers.groups.get>[0],
) {
  return {
    queryKey: getV2CustomersGroupsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customers.groups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.customers.groups.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.customers.groups.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersGroupsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CustomersGroupsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customers.groups.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.groups>[0]>,
) {
  return ['v2', '/v2/customers/groups/{group_id}', toValue(params)] as const
}

export function getV2CustomersGroupsGroupIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.groups>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers.groups>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomersGroupsGroupIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customers
        .groups(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.groups>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers.groups>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersGroupsGroupIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CustomersGroupsGroupIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customers
          .groups(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.groups>[0]>) {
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
      const { data, error } = await client.v2.customers.groups(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.groups>[0]>) {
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
      const { data, error } = await client.v2.customers
        .groups(toValue(params))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.groups>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2CustomersSegmentsQueryOptions(
  options?: Parameters<typeof client.v2.customers.segments.get>[0],
) {
  return {
    queryKey: getV2CustomersSegmentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customers.segments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.customers.segments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.customers.segments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersSegmentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.customers.segments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CustomersSegmentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customers.segments.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomersSegmentsSegmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.segments>[0]>,
) {
  return ['v2', '/v2/customers/segments/{segment_id}', toValue(params)] as const
}

export function getV2CustomersSegmentsSegmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.segments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers.segments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomersSegmentsSegmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.customers
        .segments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers.segments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers.segments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersSegmentsSegmentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CustomersSegmentsSegmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.customers
          .segments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2CustomersCustomerIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
) {
  return ['v2', '/v2/customers/{customer_id}', toValue(params)] as const
}

export function getV2CustomersCustomerIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.customers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2CustomersCustomerIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .customers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.customers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CustomersCustomerIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2CustomersCustomerIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .customers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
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
      const { data, error } = await client.v2.customers(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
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
      const { data, error } = await client.v2.customers(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>) {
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
      const { data, error } = await client.v2.customers(toValue(params)).cards.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['cards']>[0]>,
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
      const { data, error } = await client.v2
        .customers(toValue(params))
        .cards(toValue(params2))
        .delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['cards']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['groups']>[0]>,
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
      const { data, error } = await client.v2
        .customers(toValue(params))
        .groups(toValue(params2))
        .put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.customers>['groups']>['put']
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['groups']>[0]>,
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
        .customers(toValue(params))
        .groups(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.customers>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.customers>['groups']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2DevicesCodesQueryOptions(
  options?: Parameters<typeof client.v2.devices.codes.get>[0],
) {
  return {
    queryKey: getV2DevicesCodesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.devices.codes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2DevicesCodes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.devices.codes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.devices.codes.get>>, { error: null }>['data'],
          ReturnType<typeof getV2DevicesCodesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.devices.codes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DevicesCodesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.devices.codes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.devices.codes.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.devices.codes.post>[0]
            options?: Parameters<typeof client.v2.devices.codes.post>[1]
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

export function getV2DevicesCodesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.devices.codes>[0]>,
) {
  return ['v2', '/v2/devices/codes/{id}', toValue(params)] as const
}

export function getV2DevicesCodesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.devices.codes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.devices.codes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DevicesCodesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.devices
        .codes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.devices.codes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.devices.codes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DevicesCodesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.devices.codes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DevicesCodesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.devices
          .codes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DisputesQueryKey(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes', keyArgs] as const
}

export function getV2DisputesQueryOptions(options?: Parameters<typeof client.v2.disputes.get>[0]) {
  return {
    queryKey: getV2DisputesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.disputes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Disputes<
  TData = Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.disputes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.disputes.get>>, { error: null }>['data'],
          ReturnType<typeof getV2DisputesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.disputes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2DisputesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.disputes.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DisputesDisputeIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
) {
  return ['v2', '/v2/disputes/{dispute_id}', toValue(params)] as const
}

export function getV2DisputesDisputeIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.disputes>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DisputesDisputeIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .disputes(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DisputesDisputeIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2DisputesDisputeIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .disputes(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>) {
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
      const { data, error } = await client.v2.disputes(toValue(params)).accept.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/disputes/{dispute_id}/evidence', toValue(params), keyArgs] as const
}

export function getV2DisputesDisputeIdEvidenceQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.disputes>['evidence']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DisputesDisputeIdEvidenceQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .disputes(toValue(params))
        .evidence.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DisputesDisputeIdEvidenceQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2DisputesDisputeIdEvidenceQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .disputes(toValue(params))
          .evidence.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>) {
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
      const { data, error } = await client.v2
        .disputes(toValue(params))
        ['evidence-text'].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0]>,
) {
  return [
    'v2',
    '/v2/disputes/{dispute_id}/evidence/{evidence_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2DisputesDisputeIdEvidenceEvidenceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DisputesDisputeIdEvidenceEvidenceIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .disputes(toValue(params))
        .evidence(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.disputes>['evidence']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DisputesDisputeIdEvidenceEvidenceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2DisputesDisputeIdEvidenceEvidenceIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .disputes(toValue(params))
          .evidence(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0]>,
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
        .disputes(toValue(params))
        .evidence(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.disputes>['evidence']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>) {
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
        .disputes(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.disputes>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.disputes>['submit-evidence']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.disputes>['submit-evidence']['post']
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

export function getV2EmployeesQueryOptions(
  options?: Parameters<typeof client.v2.employees.get>[0],
) {
  return {
    queryKey: getV2EmployeesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.employees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Employees<
  TData = Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.employees.get>>, { error: null }>['data'],
          ReturnType<typeof getV2EmployeesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EmployeesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.employees.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2EmployeesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.employees>[0]>,
) {
  return ['v2', '/v2/employees/{id}', toValue(params)] as const
}

export function getV2EmployeesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.employees>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.employees>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EmployeesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .employees(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.employees>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.employees>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EmployeesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EmployeesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .employees(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2GiftCardsQueryKey(
  options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/gift-cards', keyArgs] as const
}

export function getV2GiftCardsQueryOptions(
  options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0],
) {
  return {
    queryKey: getV2GiftCardsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['gift-cards'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['gift-cards']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2GiftCardsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['gift-cards']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2GiftCardsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['gift-cards'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2GiftCardsActivitiesQueryOptions(
  options?: Parameters<(typeof client.v2)['gift-cards']['activities']['get']>[0],
) {
  return {
    queryKey: getV2GiftCardsActivitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['gift-cards'].activities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2)['gift-cards']['activities']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2GiftCardsActivitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2)['gift-cards']['activities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2GiftCardsActivitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['gift-cards'].activities.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['gift-cards']>[0]>) {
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
      const { data, error } = await client.v2['gift-cards'](toValue(params))['link-customer'].post(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['gift-cards']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['gift-cards']>['link-customer']['post']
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['gift-cards']>[0]>) {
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
      const { data, error } = await client.v2['gift-cards'](toValue(params))[
        'unlink-customer'
      ].post(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['gift-cards']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2GiftCardsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['gift-cards']>[0]>,
) {
  return ['v2', '/v2/gift-cards/{id}', toValue(params)] as const
}

export function getV2GiftCardsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['gift-cards']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2GiftCardsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['gift-cards'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['gift-cards']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['gift-cards']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2GiftCardsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v2)['gift-cards']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2GiftCardsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['gift-cards'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2InventoryAdjustmentAdjustmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory.adjustment>[0]>,
) {
  return ['v2', '/v2/inventory/adjustment/{adjustment_id}', toValue(params)] as const
}

export function getV2InventoryAdjustmentAdjustmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory.adjustment>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventory.adjustment>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InventoryAdjustmentAdjustmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.inventory
        .adjustment(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory.adjustment>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustment>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventoryAdjustmentAdjustmentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2InventoryAdjustmentAdjustmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.inventory
          .adjustment(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2InventoryAdjustmentsAdjustmentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory.adjustments>[0]>,
) {
  return ['v2', '/v2/inventory/adjustments/{adjustment_id}', toValue(params)] as const
}

export function getV2InventoryAdjustmentsAdjustmentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory.adjustments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventory.adjustments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InventoryAdjustmentsAdjustmentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.inventory
        .adjustments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory.adjustments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory.adjustments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventoryAdjustmentsAdjustmentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2InventoryAdjustmentsAdjustmentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.inventory
          .adjustments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.inventory)['physical-count']>[0]>,
) {
  return ['v2', '/v2/inventory/physical-count/{physical_count_id}', toValue(params)] as const
}

export function getV2InventoryPhysicalCountPhysicalCountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.inventory)['physical-count']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InventoryPhysicalCountPhysicalCountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.inventory['physical-count'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.inventory)['physical-count']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-count']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventoryPhysicalCountPhysicalCountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2InventoryPhysicalCountPhysicalCountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.inventory['physical-count'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2InventoryPhysicalCountsPhysicalCountIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.inventory)['physical-counts']>[0]>,
) {
  return ['v2', '/v2/inventory/physical-counts/{physical_count_id}', toValue(params)] as const
}

export function getV2InventoryPhysicalCountsPhysicalCountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.inventory)['physical-counts']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InventoryPhysicalCountsPhysicalCountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.inventory['physical-counts'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.inventory)['physical-counts']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.inventory)['physical-counts']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventoryPhysicalCountsPhysicalCountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2InventoryPhysicalCountsPhysicalCountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.inventory['physical-counts'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2InventoryTransfersTransferIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory.transfers>[0]>,
) {
  return ['v2', '/v2/inventory/transfers/{transfer_id}', toValue(params)] as const
}

export function getV2InventoryTransfersTransferIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory.transfers>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventory.transfers>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InventoryTransfersTransferIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.inventory
        .transfers(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory.transfers>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory.transfers>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventoryTransfersTransferIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2InventoryTransfersTransferIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.inventory
          .transfers(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2InventoryCatalogObjectIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventory>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventory/{catalog_object_id}', toValue(params), keyArgs] as const
}

export function getV2InventoryCatalogObjectIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventory>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InventoryCatalogObjectIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .inventory(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventoryCatalogObjectIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2InventoryCatalogObjectIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .inventory(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2InventoryCatalogObjectIdChangesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventory>['changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/inventory/{catalog_object_id}/changes', toValue(params), keyArgs] as const
}

export function getV2InventoryCatalogObjectIdChangesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.inventory>['changes']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InventoryCatalogObjectIdChangesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .inventory(toValue(params))
        .changes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.inventory>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.inventory>['changes']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InventoryCatalogObjectIdChangesQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2InventoryCatalogObjectIdChangesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .inventory(toValue(params))
          .changes.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2InvoicesQueryKey(options: Parameters<typeof client.v2.invoices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/invoices', keyArgs] as const
}

export function getV2InvoicesQueryOptions(options: Parameters<typeof client.v2.invoices.get>[0]) {
  return {
    queryKey: getV2InvoicesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.invoices.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Invoices<
  TData = Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.invoices.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.invoices.get>>, { error: null }>['data'],
          ReturnType<typeof getV2InvoicesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.invoices.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2InvoicesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.invoices.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.invoices.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.invoices.post>[0]
            options?: Parameters<typeof client.v2.invoices.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2InvoicesInvoiceIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
) {
  return ['v2', '/v2/invoices/{invoice_id}', toValue(params)] as const
}

export function getV2InvoicesInvoiceIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.invoices>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2InvoicesInvoiceIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .invoices(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.invoices>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2InvoicesInvoiceIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2InvoicesInvoiceIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .invoices(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>) {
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
      const { data, error } = await client.v2.invoices(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>) {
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
      const { data, error } = await client.v2.invoices(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>) {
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
      const { data, error } = await client.v2.invoices(toValue(params)).cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>) {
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
      const { data, error } = await client.v2.invoices(toValue(params)).publish.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.invoices>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2LaborBreakTypesQueryOptions(
  options?: Parameters<(typeof client.v2.labor)['break-types']['get']>[0],
) {
  return {
    queryKey: getV2LaborBreakTypesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.labor['break-types'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.labor)['break-types']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LaborBreakTypesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['break-types']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LaborBreakTypesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.labor['break-types'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['break-types']>[0]>,
) {
  return ['v2', '/v2/labor/break-types/{id}', toValue(params)] as const
}

export function getV2LaborBreakTypesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['break-types']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.labor)['break-types']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LaborBreakTypesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.labor['break-types'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['break-types']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['break-types']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LaborBreakTypesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LaborBreakTypesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.labor['break-types'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['break-types']>[0]>) {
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
      const { data, error } = await client.v2.labor['break-types'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['break-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['break-types']>[0]>) {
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
      const { data, error } = await client.v2.labor['break-types'](toValue(params)).delete(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['break-types']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2LaborEmployeeWagesQueryOptions(
  options?: Parameters<(typeof client.v2.labor)['employee-wages']['get']>[0],
) {
  return {
    queryKey: getV2LaborEmployeeWagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.labor['employee-wages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.labor)['employee-wages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LaborEmployeeWagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['employee-wages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LaborEmployeeWagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.labor['employee-wages'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2LaborEmployeeWagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['employee-wages']>[0]>,
) {
  return ['v2', '/v2/labor/employee-wages/{id}', toValue(params)] as const
}

export function getV2LaborEmployeeWagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['employee-wages']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LaborEmployeeWagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.labor['employee-wages'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['employee-wages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['employee-wages']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LaborEmployeeWagesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LaborEmployeeWagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.labor['employee-wages'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.labor.shifts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.labor.shifts.post>[0]
            options?: Parameters<typeof client.v2.labor.shifts.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2LaborShiftsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.labor.shifts>[0]>,
) {
  return ['v2', '/v2/labor/shifts/{id}', toValue(params)] as const
}

export function getV2LaborShiftsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.labor.shifts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LaborShiftsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.labor
        .shifts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.labor.shifts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.labor.shifts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LaborShiftsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.labor.shifts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2LaborShiftsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.labor
          .shifts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.labor.shifts>[0]>) {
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
      const { data, error } = await client.v2.labor.shifts(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.labor.shifts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.labor.shifts>[0]>) {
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
      const { data, error } = await client.v2.labor.shifts(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.labor.shifts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2LaborTeamMemberWagesQueryOptions(
  options?: Parameters<(typeof client.v2.labor)['team-member-wages']['get']>[0],
) {
  return {
    queryKey: getV2LaborTeamMemberWagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.labor['team-member-wages'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.labor)['team-member-wages']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LaborTeamMemberWagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['team-member-wages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LaborTeamMemberWagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.labor['team-member-wages'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2LaborTeamMemberWagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['team-member-wages']>[0]>,
) {
  return ['v2', '/v2/labor/team-member-wages/{id}', toValue(params)] as const
}

export function getV2LaborTeamMemberWagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['team-member-wages']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LaborTeamMemberWagesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.labor['team-member-wages'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['team-member-wages']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2.labor)['team-member-wages']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LaborTeamMemberWagesIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LaborTeamMemberWagesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.labor['team-member-wages'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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

export function getV2LaborWorkweekConfigsQueryOptions(
  options?: Parameters<(typeof client.v2.labor)['workweek-configs']['get']>[0],
) {
  return {
    queryKey: getV2LaborWorkweekConfigsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.labor['workweek-configs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.labor)['workweek-configs']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LaborWorkweekConfigsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.labor)['workweek-configs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LaborWorkweekConfigsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.labor['workweek-configs'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['workweek-configs']>[0]>) {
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
      const { data, error } = await client.v2.labor['workweek-configs'](toValue(params)).put(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2.labor)['workweek-configs']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2LocationsQueryOptions(
  options?: Parameters<typeof client.v2.locations.get>[0],
) {
  return {
    queryKey: getV2LocationsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.locations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Locations<
  TData = Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.locations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.locations.get>>, { error: null }>['data'],
          ReturnType<typeof getV2LocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.locations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LocationsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.locations.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.locations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.locations.post>[0]
            options?: Parameters<typeof client.v2.locations.post>[1]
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
) {
  return ['v2', '/v2/locations/{location_id}', toValue(params)] as const
}

export function getV2LocationsLocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.locations>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LocationsLocationIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .locations(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.locations>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LocationsLocationIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LocationsLocationIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .locations(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>) {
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
      const { data, error } = await client.v2.locations(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>) {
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
      const { data, error } = await client.v2
        .locations(toValue(params))
        .checkouts.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.locations>['refunds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations/{location_id}/refunds', toValue(params), keyArgs] as const
}

export function getV2LocationsLocationIdRefundsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.locations>['refunds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LocationsLocationIdRefundsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .locations(toValue(params))
        .refunds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.locations>['refunds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LocationsLocationIdRefundsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LocationsLocationIdRefundsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .locations(toValue(params))
          .refunds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2LocationsLocationIdTransactionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/locations/{location_id}/transactions', toValue(params), keyArgs] as const
}

export function getV2LocationsLocationIdTransactionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.locations>['transactions']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LocationsLocationIdTransactionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .locations(toValue(params))
        .transactions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.locations>['transactions']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LocationsLocationIdTransactionsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LocationsLocationIdTransactionsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .locations(toValue(params))
          .transactions.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>) {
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
      const { data, error } = await client.v2
        .locations(toValue(params))
        .transactions.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0]>,
) {
  return [
    'v2',
    '/v2/locations/{location_id}/transactions/{transaction_id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2LocationsLocationIdTransactionsTransactionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2LocationsLocationIdTransactionsTransactionIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .locations(toValue(params))
        .transactions(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.locations>['transactions']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LocationsLocationIdTransactionsTransactionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2LocationsLocationIdTransactionsTransactionIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .locations(toValue(params))
          .transactions(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0]>,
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
        .locations(toValue(params))
        .transactions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<typeof client.v2.locations>['transactions']
                >['capture']['post']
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0]>,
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
        .locations(toValue(params))
        .transactions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0]>,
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
        .locations(toValue(params))
        .transactions(toValue(params2))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.locations>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.locations>['transactions']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.accounts>[0]>,
) {
  return ['v2', '/v2/loyalty/accounts/{account_id}', toValue(params)] as const
}

export function getV2LoyaltyAccountsAccountIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.accounts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.loyalty.accounts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LoyaltyAccountsAccountIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.loyalty
        .accounts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.accounts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LoyaltyAccountsAccountIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LoyaltyAccountsAccountIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.loyalty
          .accounts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.accounts>[0]>) {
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
        .accounts(toValue(params))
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.loyalty.accounts>['accumulate']['post']>
            >,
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.accounts>[0]>) {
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
      const { data, error } = await client.v2.loyalty
        .accounts(toValue(params))
        .adjust.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.accounts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2LoyaltyProgramsQueryOptions(
  options?: Parameters<typeof client.v2.loyalty.programs.get>[0],
) {
  return {
    queryKey: getV2LoyaltyProgramsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.loyalty.programs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.loyalty.programs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LoyaltyProgramsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.loyalty.programs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2LoyaltyProgramsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.loyalty.programs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2LoyaltyProgramsProgramIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.programs>[0]>,
) {
  return ['v2', '/v2/loyalty/programs/{program_id}', toValue(params)] as const
}

export function getV2LoyaltyProgramsProgramIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.programs>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.loyalty.programs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LoyaltyProgramsProgramIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.loyalty
        .programs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.programs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.programs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LoyaltyProgramsProgramIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LoyaltyProgramsProgramIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.loyalty
          .programs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.programs>[0]>) {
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
      const { data, error } = await client.v2.loyalty
        .programs(toValue(params))
        .calculate.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.programs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.rewards>[0]>,
) {
  return ['v2', '/v2/loyalty/rewards/{reward_id}', toValue(params)] as const
}

export function getV2LoyaltyRewardsRewardIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.rewards>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.loyalty.rewards>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2LoyaltyRewardsRewardIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.loyalty
        .rewards(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.rewards>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.loyalty.rewards>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2LoyaltyRewardsRewardIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2LoyaltyRewardsRewardIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.loyalty
          .rewards(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.rewards>[0]>) {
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
      const { data, error } = await client.v2.loyalty.rewards(toValue(params)).delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.rewards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.rewards>[0]>) {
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
      const { data, error } = await client.v2.loyalty
        .rewards(toValue(params))
        .redeem.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.loyalty.rewards>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2MerchantsQueryOptions(
  options?: Parameters<typeof client.v2.merchants.get>[0],
) {
  return {
    queryKey: getV2MerchantsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.merchants.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Merchants<
  TData = Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.merchants.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.merchants.get>>, { error: null }>['data'],
          ReturnType<typeof getV2MerchantsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.merchants.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2MerchantsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.merchants.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2MerchantsMerchantIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.merchants>[0]>,
) {
  return ['v2', '/v2/merchants/{merchant_id}', toValue(params)] as const
}

export function getV2MerchantsMerchantIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.merchants>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.merchants>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2MerchantsMerchantIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .merchants(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.merchants>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.merchants>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2MerchantsMerchantIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2MerchantsMerchantIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .merchants(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.orders.post>[0]
            options?: Parameters<typeof client.v2.orders.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.orders.search.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.orders.search.post>[0]
            options?: Parameters<typeof client.v2.orders.search.post>[1]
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

export function getV2OrdersOrderIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
) {
  return ['v2', '/v2/orders/{order_id}', toValue(params)] as const
}

export function getV2OrdersOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2OrdersOrderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .orders(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2OrdersOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.orders>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OrdersOrderIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.orders>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2OrdersOrderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .orders(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV2OrdersOrderIdMutationKey() {
  return ['v2', '/v2/orders/{order_id}', 'PUT'] as const
}

export function getPutV2OrdersOrderIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>) {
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
      const { data, error } = await client.v2.orders(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV2OrdersOrderId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.orders>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>) {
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
      const { data, error } = await client.v2.orders(toValue(params)).pay.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.orders>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2PaymentsQueryOptions(options?: Parameters<typeof client.v2.payments.get>[0]) {
  return {
    queryKey: getV2PaymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.payments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Payments<
  TData = Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.payments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.payments.get>>, { error: null }>['data'],
          ReturnType<typeof getV2PaymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.payments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2PaymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.payments.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.payments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.payments.post>[0]
            options?: Parameters<typeof client.v2.payments.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2PaymentsPaymentIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
) {
  return ['v2', '/v2/payments/{payment_id}', toValue(params)] as const
}

export function getV2PaymentsPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.payments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2PaymentsPaymentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .payments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.payments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2PaymentsPaymentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2PaymentsPaymentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .payments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>) {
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
      const { data, error } = await client.v2.payments(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>) {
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
      const { data, error } = await client.v2.payments(toValue(params)).cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>) {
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
      const { data, error } = await client.v2.payments(toValue(params)).complete.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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

export function getV2RefundsQueryOptions(options?: Parameters<typeof client.v2.refunds.get>[0]) {
  return {
    queryKey: getV2RefundsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.refunds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Refunds<
  TData = Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.refunds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.refunds.get>>, { error: null }>['data'],
          ReturnType<typeof getV2RefundsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.refunds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2RefundsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.refunds.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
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
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.refunds.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.refunds.post>[0]
            options?: Parameters<typeof client.v2.refunds.post>[1]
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

export function getV2RefundsRefundIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.refunds>[0]>,
) {
  return ['v2', '/v2/refunds/{refund_id}', toValue(params)] as const
}

export function getV2RefundsRefundIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.refunds>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.refunds>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2RefundsRefundIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .refunds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2RefundsRefundId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.refunds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.refunds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2RefundsRefundIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.refunds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2RefundsRefundIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .refunds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SitesQueryKey() {
  return ['v2', '/v2/sites'] as const
}

export function getV2SitesQueryOptions(options?: Parameters<typeof client.v2.sites.get>[0]) {
  return {
    queryKey: getV2SitesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.sites.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Sites<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sites.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.sites.get>>, { error: null }>['data'],
          ReturnType<typeof getV2SitesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sites.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SitesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.sites.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2SitesSiteIdSnippetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sites>[0]>,
) {
  return ['v2', '/v2/sites/{site_id}/snippet', toValue(params)] as const
}

export function getV2SitesSiteIdSnippetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sites>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.sites>['snippet']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SitesSiteIdSnippetQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .sites(toValue(params))
        .snippet.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sites>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sites>['snippet']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SitesSiteIdSnippetQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2SitesSiteIdSnippetQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .sites(toValue(params))
          .snippet.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.sites>[0]>) {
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
      const { data, error } = await client.v2.sites(toValue(params)).snippet.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.sites>[0]>) {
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
      const { data, error } = await client.v2.sites(toValue(params)).snippet.delete(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sites>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.subscriptions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.subscriptions.post>[0]
            options?: Parameters<typeof client.v2.subscriptions.post>[1]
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>,
) {
  return ['v2', '/v2/subscriptions/{subscription_id}', toValue(params)] as const
}

export function getV2SubscriptionsSubscriptionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.subscriptions>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SubscriptionsSubscriptionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .subscriptions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SubscriptionsSubscriptionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2SubscriptionsSubscriptionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .subscriptions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>) {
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
      const { data, error } = await client.v2.subscriptions(toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>) {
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
      const { data, error } = await client.v2
        .subscriptions(toValue(params))
        .cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.subscriptions>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/subscriptions/{subscription_id}/events', toValue(params), keyArgs] as const
}

export function getV2SubscriptionsSubscriptionIdEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.subscriptions>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SubscriptionsSubscriptionIdEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .subscriptions(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.subscriptions>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SubscriptionsSubscriptionIdEventsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getV2SubscriptionsSubscriptionIdEventsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .subscriptions(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>) {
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
      const { data, error } = await client.v2
        .subscriptions(toValue(params))
        .resume.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.subscriptions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>,
) {
  return ['v2', '/v2/team-members/{team_member_id}', toValue(params)] as const
}

export function getV2TeamMembersTeamMemberIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TeamMembersTeamMemberIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['team-members'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v2)['team-members']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TeamMembersTeamMemberIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2TeamMembersTeamMemberIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['team-members'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>) {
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
      const { data, error } = await client.v2['team-members'](toValue(params)).put(body, options)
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>,
) {
  return ['v2', '/v2/team-members/{team_member_id}/wage-setting', toValue(params)] as const
}

export function getV2TeamMembersTeamMemberIdWageSettingQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TeamMembersTeamMemberIdWageSettingQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2['team-members'](toValue(params))['wage-setting'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TeamMembersTeamMemberIdWageSettingQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2TeamMembersTeamMemberIdWageSettingQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2['team-members'](toValue(params))[
          'wage-setting'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>) {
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
      const { data, error } = await client.v2['team-members'](toValue(params))['wage-setting'].put(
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
  params: MaybeRefOrGetter<Parameters<(typeof client.v2)['team-members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['team-members']>['wage-setting']['put']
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.checkouts>[0]>,
) {
  return ['v2', '/v2/terminals/checkouts/{checkout_id}', toValue(params)] as const
}

export function getV2TerminalsCheckoutsCheckoutIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.checkouts>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.terminals.checkouts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TerminalsCheckoutsCheckoutIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.terminals
        .checkouts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.checkouts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.terminals.checkouts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TerminalsCheckoutsCheckoutIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2TerminalsCheckoutsCheckoutIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.terminals
          .checkouts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.checkouts>[0]>) {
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
      const { data, error } = await client.v2.terminals
        .checkouts(toValue(params))
        .cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.checkouts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.refunds>[0]>,
) {
  return ['v2', '/v2/terminals/refunds/{terminal_refund_id}', toValue(params)] as const
}

export function getV2TerminalsRefundsTerminalRefundIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.refunds>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TerminalsRefundsTerminalRefundIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.terminals
        .refunds(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.refunds>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TerminalsRefundsTerminalRefundIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getV2TerminalsRefundsTerminalRefundIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.terminals
          .refunds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.refunds>[0]>) {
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
      const { data, error } = await client.v2.terminals
        .refunds(toValue(params))
        .cancel.post(body, options)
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
  params: MaybeRefOrGetter<Parameters<typeof client.v2.terminals.refunds>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.terminals.refunds>['cancel']['post']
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
