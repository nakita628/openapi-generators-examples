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

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1UsersMeQueryKey() {
  return ['api', '/api/v1/users/me'] as const
}

export function getApiV1UsersMeQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.users.me.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1UsersMeQueryKey>
  >({
    queryKey: getApiV1UsersMeQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.users.me.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1UsersMe<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.users.me.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.users.me.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1UsersMeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.users.me.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1UsersMeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1CompaniesCompanyIdEmployeesQueryKey(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.companies>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/companies/{company_id}/employees', params, keyArgs] as const
}

export function getApiV1CompaniesCompanyIdEmployeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.companies>['employees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1CompaniesCompanyIdEmployeesQueryKey>
  >({
    queryKey: getApiV1CompaniesCompanyIdEmployeesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .companies(params)
        .employees.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1CompaniesCompanyIdEmployees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompaniesCompanyIdEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.companies>['employees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1CompaniesCompanyIdEmployeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1CompaniesCompanyIdEmployees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.companies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.companies>['employees']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1CompaniesCompanyIdEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.companies>['employees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1CompaniesCompanyIdEmployeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EmployeesQueryKey(
  options: Parameters<typeof client.api.v1.employees.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees', keyArgs] as const
}

export function getApiV1EmployeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.employees.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.employees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesQueryKey>
  >({
    queryKey: getApiV1EmployeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.employees.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Employees<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.employees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1EmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Employees<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.employees.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1EmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1EmployeesMutationKey() {
  return ['api', '/api/v1/employees', 'POST'] as const
}

export function getPostApiV1EmployeesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.employees.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.employees.post>[0]
      options?: Parameters<typeof client.api.v1.employees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmployeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.employees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Employees<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.employees.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.employees.post>[0]
          options?: Parameters<typeof client.api.v1.employees.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1EmployeesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1EmployeesIdQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{id}', params, keyArgs] as const
}

export function getApiV1EmployeesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesIdQueryKey>
  >({
    queryKey: getApiV1EmployeesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1EmployeesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1EmployeesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutApiV1EmployeesIdMutationKey() {
  return ['api', '/api/v1/employees/{id}', 'PUT'] as const
}

export function getPutApiV1EmployeesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.employees(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.employees>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1EmployeesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1EmployeesIdMutationKey() {
  return ['api', '/api/v1/employees/{id}', 'DELETE'] as const
}

export function getDeleteApiV1EmployeesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1EmployeesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.employees(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1EmployeesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.employees>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1EmployeesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1EmployeesEmployeeIdProfileRuleQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/profile_rule', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdProfileRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdProfileRuleQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdProfileRuleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .profile_rule.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdProfileRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdProfileRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdProfileRuleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdProfileRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdProfileRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdProfileRuleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdProfileRuleMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/profile_rule', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdProfileRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdProfileRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.employees(params).profile_rule.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdProfileRule<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.employees>['profile_rule']['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdProfileRuleMutationOptions<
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

export function getApiV1EmployeesEmployeeIdHealthInsuranceRuleQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/health_insurance_rule', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdHealthInsuranceRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdHealthInsuranceRuleQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdHealthInsuranceRuleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .health_insurance_rule.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdHealthInsuranceRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdHealthInsuranceRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdHealthInsuranceRuleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdHealthInsuranceRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdHealthInsuranceRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdHealthInsuranceRuleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdHealthInsuranceRuleMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/health_insurance_rule', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdHealthInsuranceRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdHealthInsuranceRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .health_insurance_rule.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdHealthInsuranceRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.employees>['health_insurance_rule']['put']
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
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdHealthInsuranceRuleMutationOptions<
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

export function getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/welfare_pension_insurance_rule',
    params,
    keyArgs,
  ] as const
}

export function getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .welfare_pension_insurance_rule.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/welfare_pension_insurance_rule', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .welfare_pension_insurance_rule.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdWelfarePensionInsuranceRule<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.employees>['welfare_pension_insurance_rule']['put']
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
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdWelfarePensionInsuranceRuleMutationOptions<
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

export function getApiV1EmployeesEmployeeIdDependentRulesQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/dependent_rules', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdDependentRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdDependentRulesQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdDependentRulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .dependent_rules.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdDependentRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdDependentRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdDependentRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdDependentRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdDependentRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['dependent_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdDependentRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdDependentRulesBulkUpdateMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/dependent_rules/bulk_update', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdDependentRulesBulkUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdDependentRulesBulkUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .dependent_rules.bulk_update.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdDependentRulesBulkUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.employees>['dependent_rules']['bulk_update']['put']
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
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdDependentRulesBulkUpdateMutationOptions<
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

export function getApiV1EmployeesEmployeeIdBankAccountRuleQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/bank_account_rule', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdBankAccountRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdBankAccountRuleQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdBankAccountRuleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .bank_account_rule.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdBankAccountRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdBankAccountRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdBankAccountRuleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdBankAccountRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdBankAccountRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdBankAccountRuleQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdBankAccountRuleMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/bank_account_rule', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdBankAccountRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdBankAccountRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .bank_account_rule.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdBankAccountRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.employees>['bank_account_rule']['put']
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
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdBankAccountRuleMutationOptions<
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

export function getApiV1EmployeesEmployeeIdBasicPayRuleQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/basic_pay_rule', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdBasicPayRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdBasicPayRuleQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdBasicPayRuleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .basic_pay_rule.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdBasicPayRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdBasicPayRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdBasicPayRuleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdBasicPayRule<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdBasicPayRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdBasicPayRuleQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdBasicPayRuleMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/basic_pay_rule', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdBasicPayRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdBasicPayRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .basic_pay_rule.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdBasicPayRule<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.employees>['basic_pay_rule']['put']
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
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdBasicPayRuleMutationOptions<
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

export function getApiV1EmployeesEmployeeIdAllowanceRulesQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/allowance_rules', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdAllowanceRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdAllowanceRulesQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdAllowanceRulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .allowance_rules.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdAllowanceRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdAllowanceRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdAllowanceRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdAllowanceRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdAllowanceRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdAllowanceRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdAllowanceRulesMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/allowance_rules', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdAllowanceRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdAllowanceRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .allowance_rules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdAllowanceRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.employees>['allowance_rules']['put']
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
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdAllowanceRulesMutationOptions<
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

export function getDeleteApiV1EmployeesEmployeeIdAllowanceRulesIdMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/allowance_rules/{id}', 'DELETE'] as const
}

export function getDeleteApiV1EmployeesEmployeeIdAllowanceRulesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1EmployeesEmployeeIdAllowanceRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .allowance_rules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1EmployeesEmployeeIdAllowanceRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['allowance_rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['allowance_rules']>['delete']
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
  const mutationDefaults = getDeleteApiV1EmployeesEmployeeIdAllowanceRulesIdMutationOptions<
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

export function getApiV1EmployeesEmployeeIdDeductionRulesQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/deduction_rules', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdDeductionRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdDeductionRulesQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdDeductionRulesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .deduction_rules.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdDeductionRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdDeductionRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdDeductionRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdDeductionRules<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdDeductionRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdDeductionRulesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdDeductionRulesMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/deduction_rules', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdDeductionRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdDeductionRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .deduction_rules.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdDeductionRules<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']>[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.employees>['deduction_rules']['put']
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
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdDeductionRulesMutationOptions<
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

export function getDeleteApiV1EmployeesEmployeeIdDeductionRulesIdMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/deduction_rules/{id}', 'DELETE'] as const
}

export function getDeleteApiV1EmployeesEmployeeIdDeductionRulesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1EmployeesEmployeeIdDeductionRulesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .deduction_rules(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1EmployeesEmployeeIdDeductionRulesId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['deduction_rules']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['deduction_rules']>['delete']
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
  const mutationDefaults = getDeleteApiV1EmployeesEmployeeIdDeductionRulesIdMutationOptions<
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

export function getApiV1EmployeesEmployeeIdProfileCustomFieldsQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/profile_custom_fields', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdProfileCustomFieldsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdProfileCustomFieldsQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdProfileCustomFieldsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .profile_custom_fields.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdProfileCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdProfileCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdProfileCustomFieldsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdProfileCustomFields<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdProfileCustomFieldsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['profile_custom_fields']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdProfileCustomFieldsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EmployeesEmployeeIdWorkRecordsDateQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/work_records/{date}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1EmployeesEmployeeIdWorkRecordsDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdWorkRecordsDateQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdWorkRecordsDateQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .work_records(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdWorkRecordsDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdWorkRecordsDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdWorkRecordsDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdWorkRecordsDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdWorkRecordsDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdWorkRecordsDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdWorkRecordsDateMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/work_records/{date}', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdWorkRecordsDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdWorkRecordsDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .work_records(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdWorkRecordsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['put']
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
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdWorkRecordsDateMutationOptions<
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

export function getDeleteApiV1EmployeesEmployeeIdWorkRecordsDateMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/work_records/{date}', 'DELETE'] as const
}

export function getDeleteApiV1EmployeesEmployeeIdWorkRecordsDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1EmployeesEmployeeIdWorkRecordsDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .work_records(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1EmployeesEmployeeIdWorkRecordsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_records']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
          >[0]
          options: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_records']>['delete']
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
  const mutationDefaults = getDeleteApiV1EmployeesEmployeeIdWorkRecordsDateMutationOptions<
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

export function getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/work_record_summaries/{year}/{month}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .work_record_summaries(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthQueryOptions<TData, TError>(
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

export function useSuspenseApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthQueryOptions<TData, TError>(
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

export function getPutApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthMutationKey() {
  return [
    'api',
    '/api/v1/employees/{employee_id}/work_record_summaries/{year}/{month}',
    'PUT',
  ] as const
}

export function getPutApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .work_record_summaries(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonth<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['work_record_summaries']>
            >['put']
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
    getPutApiV1EmployeesEmployeeIdWorkRecordSummariesYearMonthMutationOptions<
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

export function getApiV1EmployeesEmployeeIdTimeClocksQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/time_clocks', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdTimeClocksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdTimeClocksQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdTimeClocksQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .time_clocks.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdTimeClocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdTimeClocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdTimeClocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdTimeClocks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdTimeClocksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdTimeClocksQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1EmployeesEmployeeIdTimeClocksMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/time_clocks', 'POST'] as const
}

export function getPostApiV1EmployeesEmployeeIdTimeClocksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1EmployeesEmployeeIdTimeClocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.employees(params).time_clocks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1EmployeesEmployeeIdTimeClocks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1EmployeesEmployeeIdTimeClocksMutationOptions<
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

export function getApiV1EmployeesEmployeeIdTimeClocksIdQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/time_clocks/{id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1EmployeesEmployeeIdTimeClocksIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdTimeClocksIdQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdTimeClocksIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .time_clocks(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdTimeClocksId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdTimeClocksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdTimeClocksIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdTimeClocksId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['time_clocks']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdTimeClocksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['time_clocks']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdTimeClocksIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/time_clocks/available_types',
    params,
    keyArgs,
  ] as const
}

export function getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .time_clocks.available_types.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdTimeClocksAvailableTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdTimeClocksAvailableTypes<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.employees>['time_clocks']['available_types']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdTimeClocksAvailableTypesQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EmployeesEmployeeIdSpecialHolidaysQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/special_holidays', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdSpecialHolidaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdSpecialHolidaysQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdSpecialHolidaysQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .special_holidays.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdSpecialHolidays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdSpecialHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdSpecialHolidaysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdSpecialHolidays<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdSpecialHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['special_holidays']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdSpecialHolidaysQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/attendance_tag_summaries/{year}/{month}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
  options: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthQueryKey(
      params,
      params2,
      params3,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .attendance_tag_summaries(params2)(params3)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthQueryOptions<TData, TError>(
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

export function useSuspenseApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthQueryOptions<TData, TError>(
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

export function getPutApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthMutationKey() {
  return [
    'api',
    '/api/v1/employees/{employee_id}/attendance_tag_summaries/{year}/{month}',
    'PUT',
  ] as const
}

export function getPutApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .attendance_tag_summaries(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonth<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tag_summaries']>
            >['put']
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
    getPutApiV1EmployeesEmployeeIdAttendanceTagSummariesYearMonthMutationOptions<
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

export function getApiV1EmployeesEmployeeIdAttendanceTagsQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/attendance_tags', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdAttendanceTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdAttendanceTagsQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdAttendanceTagsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .attendance_tags.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdAttendanceTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdAttendanceTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdAttendanceTagsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdAttendanceTags<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdAttendanceTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdAttendanceTagsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EmployeesEmployeeIdAttendanceTagsDateQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/employees/{employee_id}/attendance_tags/{date}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1EmployeesEmployeeIdAttendanceTagsDateQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdAttendanceTagsDateQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdAttendanceTagsDateQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .attendance_tags(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdAttendanceTagsDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdAttendanceTagsDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdAttendanceTagsDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdAttendanceTagsDate<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdAttendanceTagsDateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdAttendanceTagsDateQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1EmployeesEmployeeIdAttendanceTagsDateMutationKey() {
  return ['api', '/api/v1/employees/{employee_id}/attendance_tags/{date}', 'PUT'] as const
}

export function getPutApiV1EmployeesEmployeeIdAttendanceTagsDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1EmployeesEmployeeIdAttendanceTagsDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .attendance_tags(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1EmployeesEmployeeIdAttendanceTagsDate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.employees>['attendance_tags']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.employees>['attendance_tags']>['put']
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
  const mutationDefaults = getPutApiV1EmployeesEmployeeIdAttendanceTagsDateMutationOptions<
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

export function getApiV1SalariesEmployeePayrollStatementsQueryKey(
  options: Parameters<typeof client.api.v1.salaries.employee_payroll_statements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/salaries/employee_payroll_statements', keyArgs] as const
}

export function getApiV1SalariesEmployeePayrollStatementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.salaries.employee_payroll_statements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SalariesEmployeePayrollStatementsQueryKey>
  >({
    queryKey: getApiV1SalariesEmployeePayrollStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.salaries.employee_payroll_statements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SalariesEmployeePayrollStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SalariesEmployeePayrollStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.salaries.employee_payroll_statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1SalariesEmployeePayrollStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SalariesEmployeePayrollStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SalariesEmployeePayrollStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.salaries.employee_payroll_statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1SalariesEmployeePayrollStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1SalariesEmployeePayrollStatementsEmployeeIdQueryKey(
  params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/salaries/employee_payroll_statements/{employee_id}',
    params,
    keyArgs,
  ] as const
}

export function getApiV1SalariesEmployeePayrollStatementsEmployeeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SalariesEmployeePayrollStatementsEmployeeIdQueryKey>
  >({
    queryKey: getApiV1SalariesEmployeePayrollStatementsEmployeeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.salaries
        .employee_payroll_statements(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1SalariesEmployeePayrollStatementsEmployeeId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SalariesEmployeePayrollStatementsEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1SalariesEmployeePayrollStatementsEmployeeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1SalariesEmployeePayrollStatementsEmployeeId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SalariesEmployeePayrollStatementsEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1SalariesEmployeePayrollStatementsEmployeeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkMutationKey() {
  return [
    'api',
    '/api/v1/salaries/employee_payroll_statements/{employee_id}/remark',
    'PUT',
  ] as const
}

export function getPutApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.salaries
        .employee_payroll_statements(params)
        .remark.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1SalariesEmployeePayrollStatementsEmployeeIdRemark<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.salaries.employee_payroll_statements>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.salaries.employee_payroll_statements>['remark']['put']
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
    getPutApiV1SalariesEmployeePayrollStatementsEmployeeIdRemarkMutationOptions<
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

export function getApiV1BonusesEmployeePayrollStatementsQueryKey(
  options: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/bonuses/employee_payroll_statements', keyArgs] as const
}

export function getApiV1BonusesEmployeePayrollStatementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BonusesEmployeePayrollStatementsQueryKey>
  >({
    queryKey: getApiV1BonusesEmployeePayrollStatementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.bonuses.employee_payroll_statements.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BonusesEmployeePayrollStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BonusesEmployeePayrollStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1BonusesEmployeePayrollStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BonusesEmployeePayrollStatements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BonusesEmployeePayrollStatementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1BonusesEmployeePayrollStatementsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1BonusesEmployeePayrollStatementsEmployeeIdQueryKey(
  params: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/bonuses/employee_payroll_statements/{employee_id}',
    params,
    keyArgs,
  ] as const
}

export function getApiV1BonusesEmployeePayrollStatementsEmployeeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1BonusesEmployeePayrollStatementsEmployeeIdQueryKey>
  >({
    queryKey: getApiV1BonusesEmployeePayrollStatementsEmployeeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.bonuses
        .employee_payroll_statements(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1BonusesEmployeePayrollStatementsEmployeeId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BonusesEmployeePayrollStatementsEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1BonusesEmployeePayrollStatementsEmployeeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1BonusesEmployeePayrollStatementsEmployeeId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.bonuses.employee_payroll_statements>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1BonusesEmployeePayrollStatementsEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.bonuses.employee_payroll_statements>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1BonusesEmployeePayrollStatementsEmployeeIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EmployeeGroupMembershipsQueryKey(
  options: Parameters<typeof client.api.v1.employee_group_memberships.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employee_group_memberships', keyArgs] as const
}

export function getApiV1EmployeeGroupMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.employee_group_memberships.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeeGroupMembershipsQueryKey>
  >({
    queryKey: getApiV1EmployeeGroupMembershipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.employee_group_memberships.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeeGroupMemberships<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeeGroupMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.employee_group_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeeGroupMembershipsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeeGroupMemberships<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.employee_group_memberships.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeeGroupMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.employee_group_memberships.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeeGroupMembershipsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1EmployeesEmployeeIdGroupMembershipsQueryKey(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/employees/{employee_id}/group_memberships', params, keyArgs] as const
}

export function getApiV1EmployeesEmployeeIdGroupMembershipsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: Parameters<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1EmployeesEmployeeIdGroupMembershipsQueryKey>
  >({
    queryKey: getApiV1EmployeesEmployeeIdGroupMembershipsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .employees(params)
        .group_memberships.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1EmployeesEmployeeIdGroupMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdGroupMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1EmployeesEmployeeIdGroupMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1EmployeesEmployeeIdGroupMemberships<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.employees>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1EmployeesEmployeeIdGroupMembershipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.employees>['group_memberships']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1EmployeesEmployeeIdGroupMembershipsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1GroupsQueryKey(options: Parameters<typeof client.api.v1.groups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groups', keyArgs] as const
}

export function getApiV1GroupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groups.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.groups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GroupsQueryKey>
  >({
    queryKey: getApiV1GroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.groups.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Groups<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groups.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1GroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Groups<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groups.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.groups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.groups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1GroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1GroupsMutationKey() {
  return ['api', '/api/v1/groups', 'POST'] as const
}

export function getPostApiV1GroupsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.groups.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.groups.post>[0]
      options?: Parameters<typeof client.api.v1.groups.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1GroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.groups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groups.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.groups.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.groups.post>[0]
          options?: Parameters<typeof client.api.v1.groups.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1GroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1GroupsIdMutationKey() {
  return ['api', '/api/v1/groups/{id}', 'PUT'] as const
}

export function getPutApiV1GroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1GroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.groups(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1GroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.groups>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1GroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1GroupsIdMutationKey() {
  return ['api', '/api/v1/groups/{id}', 'DELETE'] as const
}

export function getDeleteApiV1GroupsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1GroupsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.groups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1GroupsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.groups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.groups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1GroupsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AllowancesQueryKey(
  options: Parameters<typeof client.api.v1.allowances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/allowances', keyArgs] as const
}

export function getApiV1AllowancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.allowances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allowances.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.allowances.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.allowances.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AllowancesQueryKey>
  >({
    queryKey: getApiV1AllowancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.allowances.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Allowances<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.allowances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allowances.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.allowances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AllowancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.allowances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1AllowancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Allowances<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.allowances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allowances.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.allowances.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AllowancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.allowances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1AllowancesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1AllowancesMutationKey() {
  return ['api', '/api/v1/allowances', 'POST'] as const
}

export function getPostApiV1AllowancesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allowances.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.allowances.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.allowances.post>[0]
      options: Parameters<typeof client.api.v1.allowances.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1AllowancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.allowances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Allowances<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.allowances.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.allowances.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.allowances.post>[0]
          options: Parameters<typeof client.api.v1.allowances.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1AllowancesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1AllowancesIdQueryKey(
  params: Parameters<typeof client.api.v1.allowances>[0],
  options: Parameters<ReturnType<typeof client.api.v1.allowances>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/allowances/{id}', params, keyArgs] as const
}

export function getApiV1AllowancesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.allowances>[0],
  options: Parameters<ReturnType<typeof client.api.v1.allowances>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1AllowancesIdQueryKey>
  >({
    queryKey: getApiV1AllowancesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .allowances(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1AllowancesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.allowances>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AllowancesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.allowances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1AllowancesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1AllowancesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.allowances>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.allowances>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1AllowancesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.allowances>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1AllowancesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1DeductionsQueryKey(
  options: Parameters<typeof client.api.v1.deductions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/deductions', keyArgs] as const
}

export function getApiV1DeductionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.deductions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.deductions.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.deductions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.deductions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DeductionsQueryKey>
  >({
    queryKey: getApiV1DeductionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.deductions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Deductions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.deductions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.deductions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.deductions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DeductionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.deductions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1DeductionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Deductions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.deductions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.deductions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.deductions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DeductionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.deductions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1DeductionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1DeductionsMutationKey() {
  return ['api', '/api/v1/deductions', 'POST'] as const
}

export function getPostApiV1DeductionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.deductions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.deductions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.deductions.post>[0]
      options: Parameters<typeof client.api.v1.deductions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1DeductionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.deductions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Deductions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.deductions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.deductions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.deductions.post>[0]
          options: Parameters<typeof client.api.v1.deductions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1DeductionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1DeductionsIdQueryKey(
  params: Parameters<typeof client.api.v1.deductions>[0],
  options: Parameters<ReturnType<typeof client.api.v1.deductions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/deductions/{id}', params, keyArgs] as const
}

export function getApiV1DeductionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.deductions>[0],
  options: Parameters<ReturnType<typeof client.api.v1.deductions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1DeductionsIdQueryKey>
  >({
    queryKey: getApiV1DeductionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .deductions(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1DeductionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.deductions>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DeductionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.deductions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1DeductionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1DeductionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.deductions>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.deductions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1DeductionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.deductions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1DeductionsIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1PositionsQueryKey(
  options: Parameters<typeof client.api.v1.positions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/positions', keyArgs] as const
}

export function getApiV1PositionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.positions.get>>['error'], null>,
>(options: Parameters<typeof client.api.v1.positions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PositionsQueryKey>
  >({
    queryKey: getApiV1PositionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.positions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Positions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.positions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1PositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Positions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.positions.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.positions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PositionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.positions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1PositionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostApiV1PositionsMutationKey() {
  return ['api', '/api/v1/positions', 'POST'] as const
}

export function getPostApiV1PositionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.positions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.positions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.positions.post>[0]
      options?: Parameters<typeof client.api.v1.positions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1PositionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.positions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1Positions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.positions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.positions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.positions.post>[0]
          options?: Parameters<typeof client.api.v1.positions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1PositionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutApiV1PositionsIdMutationKey() {
  return ['api', '/api/v1/positions/{id}', 'PUT'] as const
}

export function getPutApiV1PositionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.positions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1PositionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.positions(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1PositionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.positions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[0]
          options?: Parameters<ReturnType<typeof client.api.v1.positions>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiV1PositionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteApiV1PositionsIdMutationKey() {
  return ['api', '/api/v1/positions/{id}', 'DELETE'] as const
}

export function getDeleteApiV1PositionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.positions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[0]
      options: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1PositionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.positions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1PositionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.positions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.positions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[0]
          options: Parameters<ReturnType<typeof client.api.v1.positions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiV1PositionsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiV1ApprovalRequestsMonthlyAttendancesQueryKey(
  options: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/monthly_attendances', keyArgs] as const
}

export function getApiV1ApprovalRequestsMonthlyAttendancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsMonthlyAttendancesQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsMonthlyAttendancesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests.monthly_attendances.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsMonthlyAttendances<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsMonthlyAttendancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsMonthlyAttendancesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsMonthlyAttendances<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsMonthlyAttendancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsMonthlyAttendancesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ApprovalRequestsMonthlyAttendancesMutationKey() {
  return ['api', '/api/v1/approval_requests/monthly_attendances', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsMonthlyAttendancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsMonthlyAttendancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests.monthly_attendances.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsMonthlyAttendances<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[0]
          options?: Parameters<typeof client.api.v1.approval_requests.monthly_attendances.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ApprovalRequestsMonthlyAttendancesMutationOptions<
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

export function getApiV1ApprovalRequestsMonthlyAttendancesIdQueryKey(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/monthly_attendances/{id}', params, keyArgs] as const
}

export function getApiV1ApprovalRequestsMonthlyAttendancesIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsMonthlyAttendancesIdQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsMonthlyAttendancesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests
        .monthly_attendances(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsMonthlyAttendancesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsMonthlyAttendancesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsMonthlyAttendancesIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsMonthlyAttendancesId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsMonthlyAttendancesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsMonthlyAttendancesIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1ApprovalRequestsMonthlyAttendancesIdMutationKey() {
  return ['api', '/api/v1/approval_requests/monthly_attendances/{id}', 'PUT'] as const
}

export function getPutApiV1ApprovalRequestsMonthlyAttendancesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ApprovalRequestsMonthlyAttendancesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .monthly_attendances(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ApprovalRequestsMonthlyAttendancesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['put']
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
  const mutationDefaults = getPutApiV1ApprovalRequestsMonthlyAttendancesIdMutationOptions<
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

export function getDeleteApiV1ApprovalRequestsMonthlyAttendancesIdMutationKey() {
  return ['api', '/api/v1/approval_requests/monthly_attendances/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ApprovalRequestsMonthlyAttendancesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ApprovalRequestsMonthlyAttendancesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .monthly_attendances(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ApprovalRequestsMonthlyAttendancesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['delete']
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
  const mutationDefaults = getDeleteApiV1ApprovalRequestsMonthlyAttendancesIdMutationOptions<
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

export function getPostApiV1ApprovalRequestsMonthlyAttendancesIdActionsMutationKey() {
  return ['api', '/api/v1/approval_requests/monthly_attendances/{id}/actions', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsMonthlyAttendancesIdActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsMonthlyAttendancesIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .monthly_attendances(params)
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsMonthlyAttendancesIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.monthly_attendances>['actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.monthly_attendances>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                typeof client.api.v1.approval_requests.monthly_attendances
              >['actions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              typeof client.api.v1.approval_requests.monthly_attendances
            >['actions']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              typeof client.api.v1.approval_requests.monthly_attendances
            >['actions']['post']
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
  const mutationDefaults = getPostApiV1ApprovalRequestsMonthlyAttendancesIdActionsMutationOptions<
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

export function getApiV1ApprovalRequestsWorkTimesQueryKey(
  options: Parameters<typeof client.api.v1.approval_requests.work_times.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/work_times', keyArgs] as const
}

export function getApiV1ApprovalRequestsWorkTimesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.approval_requests.work_times.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsWorkTimesQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsWorkTimesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests.work_times.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsWorkTimes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsWorkTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.work_times.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsWorkTimesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsWorkTimes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsWorkTimesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.work_times.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsWorkTimesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ApprovalRequestsWorkTimesMutationKey() {
  return ['api', '/api/v1/approval_requests/work_times', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsWorkTimesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.approval_requests.work_times.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.work_times.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsWorkTimesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests.work_times.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsWorkTimes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.work_times.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.approval_requests.work_times.post>[0]
          options?: Parameters<typeof client.api.v1.approval_requests.work_times.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ApprovalRequestsWorkTimesMutationOptions<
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

export function getApiV1ApprovalRequestsWorkTimesIdQueryKey(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/work_times/{id}', params, keyArgs] as const
}

export function getApiV1ApprovalRequestsWorkTimesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsWorkTimesIdQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsWorkTimesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests
        .work_times(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsWorkTimesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsWorkTimesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsWorkTimesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsWorkTimesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsWorkTimesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsWorkTimesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1ApprovalRequestsWorkTimesIdMutationKey() {
  return ['api', '/api/v1/approval_requests/work_times/{id}', 'PUT'] as const
}

export function getPutApiV1ApprovalRequestsWorkTimesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.work_times>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ApprovalRequestsWorkTimesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .work_times(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ApprovalRequestsWorkTimesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['put']>[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.work_times>['put']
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
  const mutationDefaults = getPutApiV1ApprovalRequestsWorkTimesIdMutationOptions<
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

export function getDeleteApiV1ApprovalRequestsWorkTimesIdMutationKey() {
  return ['api', '/api/v1/approval_requests/work_times/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ApprovalRequestsWorkTimesIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.work_times>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']>[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ApprovalRequestsWorkTimesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .work_times(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ApprovalRequestsWorkTimesId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.work_times>['delete']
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
  const mutationDefaults = getDeleteApiV1ApprovalRequestsWorkTimesIdMutationOptions<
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

export function getPostApiV1ApprovalRequestsWorkTimesIdActionsMutationKey() {
  return ['api', '/api/v1/approval_requests/work_times/{id}/actions', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsWorkTimesIdActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.work_times>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsWorkTimesIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .work_times(params)
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsWorkTimesIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.work_times>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.work_times>['actions']['post']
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
  const mutationDefaults = getPostApiV1ApprovalRequestsWorkTimesIdActionsMutationOptions<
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

export function getApiV1ApprovalRequestsPaidHolidaysQueryKey(
  options: Parameters<typeof client.api.v1.approval_requests.paid_holidays.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/paid_holidays', keyArgs] as const
}

export function getApiV1ApprovalRequestsPaidHolidaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.approval_requests.paid_holidays.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsPaidHolidaysQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsPaidHolidaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests.paid_holidays.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsPaidHolidays<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsPaidHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.paid_holidays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsPaidHolidaysQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsPaidHolidays<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsPaidHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.paid_holidays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsPaidHolidaysQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ApprovalRequestsPaidHolidaysMutationKey() {
  return ['api', '/api/v1/approval_requests/paid_holidays', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsPaidHolidaysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsPaidHolidaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests.paid_holidays.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsPaidHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.paid_holidays.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[0]
          options?: Parameters<typeof client.api.v1.approval_requests.paid_holidays.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ApprovalRequestsPaidHolidaysMutationOptions<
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

export function getApiV1ApprovalRequestsPaidHolidaysIdQueryKey(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/paid_holidays/{id}', params, keyArgs] as const
}

export function getApiV1ApprovalRequestsPaidHolidaysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsPaidHolidaysIdQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsPaidHolidaysIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests
        .paid_holidays(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsPaidHolidaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsPaidHolidaysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsPaidHolidaysIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsPaidHolidaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsPaidHolidaysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsPaidHolidaysIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1ApprovalRequestsPaidHolidaysIdMutationKey() {
  return ['api', '/api/v1/approval_requests/paid_holidays/{id}', 'PUT'] as const
}

export function getPutApiV1ApprovalRequestsPaidHolidaysIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ApprovalRequestsPaidHolidaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .paid_holidays(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ApprovalRequestsPaidHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['put']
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
  const mutationDefaults = getPutApiV1ApprovalRequestsPaidHolidaysIdMutationOptions<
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

export function getDeleteApiV1ApprovalRequestsPaidHolidaysIdMutationKey() {
  return ['api', '/api/v1/approval_requests/paid_holidays/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ApprovalRequestsPaidHolidaysIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ApprovalRequestsPaidHolidaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .paid_holidays(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ApprovalRequestsPaidHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['delete']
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
  const mutationDefaults = getDeleteApiV1ApprovalRequestsPaidHolidaysIdMutationOptions<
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

export function getPostApiV1ApprovalRequestsPaidHolidaysIdActionsMutationKey() {
  return ['api', '/api/v1/approval_requests/paid_holidays/{id}/actions', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsPaidHolidaysIdActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsPaidHolidaysIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .paid_holidays(params)
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsPaidHolidaysIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.paid_holidays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.paid_holidays>['actions']['post']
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
  const mutationDefaults = getPostApiV1ApprovalRequestsPaidHolidaysIdActionsMutationOptions<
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

export function getApiV1ApprovalRequestsSpecialHolidaysQueryKey(
  options: Parameters<typeof client.api.v1.approval_requests.special_holidays.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/special_holidays', keyArgs] as const
}

export function getApiV1ApprovalRequestsSpecialHolidaysQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.approval_requests.special_holidays.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsSpecialHolidaysQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsSpecialHolidaysQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests.special_holidays.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsSpecialHolidays<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsSpecialHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.special_holidays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsSpecialHolidaysQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsSpecialHolidays<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsSpecialHolidaysQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.special_holidays.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsSpecialHolidaysQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ApprovalRequestsSpecialHolidaysMutationKey() {
  return ['api', '/api/v1/approval_requests/special_holidays', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsSpecialHolidaysMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsSpecialHolidaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests.special_holidays.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsSpecialHolidays<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.special_holidays.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[0]
          options?: Parameters<typeof client.api.v1.approval_requests.special_holidays.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ApprovalRequestsSpecialHolidaysMutationOptions<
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

export function getApiV1ApprovalRequestsSpecialHolidaysIdQueryKey(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/special_holidays/{id}', params, keyArgs] as const
}

export function getApiV1ApprovalRequestsSpecialHolidaysIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options: Parameters<
    ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsSpecialHolidaysIdQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsSpecialHolidaysIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests
        .special_holidays(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsSpecialHolidaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsSpecialHolidaysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsSpecialHolidaysIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsSpecialHolidaysId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsSpecialHolidaysIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<typeof client.api.v1.approval_requests.special_holidays>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsSpecialHolidaysIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1ApprovalRequestsSpecialHolidaysIdMutationKey() {
  return ['api', '/api/v1/approval_requests/special_holidays/{id}', 'PUT'] as const
}

export function getPutApiV1ApprovalRequestsSpecialHolidaysIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ApprovalRequestsSpecialHolidaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .special_holidays(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ApprovalRequestsSpecialHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.special_holidays>['put']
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
  const mutationDefaults = getPutApiV1ApprovalRequestsSpecialHolidaysIdMutationOptions<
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

export function getDeleteApiV1ApprovalRequestsSpecialHolidaysIdMutationKey() {
  return ['api', '/api/v1/approval_requests/special_holidays/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ApprovalRequestsSpecialHolidaysIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ApprovalRequestsSpecialHolidaysIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .special_holidays(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ApprovalRequestsSpecialHolidaysId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.special_holidays>['delete']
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
  const mutationDefaults = getDeleteApiV1ApprovalRequestsSpecialHolidaysIdMutationOptions<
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

export function getPostApiV1ApprovalRequestsSpecialHolidaysIdActionsMutationKey() {
  return ['api', '/api/v1/approval_requests/special_holidays/{id}/actions', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsSpecialHolidaysIdActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsSpecialHolidaysIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .special_holidays(params)
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsSpecialHolidaysIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.special_holidays>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.special_holidays>['actions']['post']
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
  const mutationDefaults = getPostApiV1ApprovalRequestsSpecialHolidaysIdActionsMutationOptions<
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

export function getApiV1ApprovalRequestsOvertimeWorksQueryKey(
  options: Parameters<typeof client.api.v1.approval_requests.overtime_works.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/overtime_works', keyArgs] as const
}

export function getApiV1ApprovalRequestsOvertimeWorksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.approval_requests.overtime_works.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsOvertimeWorksQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsOvertimeWorksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests.overtime_works.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsOvertimeWorks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsOvertimeWorksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.overtime_works.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsOvertimeWorksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsOvertimeWorks<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsOvertimeWorksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.overtime_works.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsOvertimeWorksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostApiV1ApprovalRequestsOvertimeWorksMutationKey() {
  return ['api', '/api/v1/approval_requests/overtime_works', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsOvertimeWorksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[0]
      options?: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsOvertimeWorksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests.overtime_works.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsOvertimeWorks<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[0]
          options?: Parameters<typeof client.api.v1.approval_requests.overtime_works.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiV1ApprovalRequestsOvertimeWorksMutationOptions<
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

export function getApiV1ApprovalRequestsOvertimeWorksIdQueryKey(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/overtime_works/{id}', params, keyArgs] as const
}

export function getApiV1ApprovalRequestsOvertimeWorksIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsOvertimeWorksIdQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsOvertimeWorksIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests
        .overtime_works(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsOvertimeWorksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsOvertimeWorksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsOvertimeWorksIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsOvertimeWorksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsOvertimeWorksIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsOvertimeWorksIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1ApprovalRequestsOvertimeWorksIdMutationKey() {
  return ['api', '/api/v1/approval_requests/overtime_works/{id}', 'PUT'] as const
}

export function getPutApiV1ApprovalRequestsOvertimeWorksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']>[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1ApprovalRequestsOvertimeWorksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .overtime_works(params)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1ApprovalRequestsOvertimeWorksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.overtime_works>['put']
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
  const mutationDefaults = getPutApiV1ApprovalRequestsOvertimeWorksIdMutationOptions<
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

export function getDeleteApiV1ApprovalRequestsOvertimeWorksIdMutationKey() {
  return ['api', '/api/v1/approval_requests/overtime_works/{id}', 'DELETE'] as const
}

export function getDeleteApiV1ApprovalRequestsOvertimeWorksIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
      >[0]
      options: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1ApprovalRequestsOvertimeWorksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .overtime_works(params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1ApprovalRequestsOvertimeWorksId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
          >[0]
          options: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.overtime_works>['delete']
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
  const mutationDefaults = getDeleteApiV1ApprovalRequestsOvertimeWorksIdMutationOptions<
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

export function getPostApiV1ApprovalRequestsOvertimeWorksIdActionsMutationKey() {
  return ['api', '/api/v1/approval_requests/overtime_works/{id}/actions', 'POST'] as const
}

export function getPostApiV1ApprovalRequestsOvertimeWorksIdActionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
      >[0]
      options?: Parameters<
        ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1ApprovalRequestsOvertimeWorksIdActionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1.approval_requests
        .overtime_works(params)
        .actions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1ApprovalRequestsOvertimeWorksIdActions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.approval_requests.overtime_works>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.api.v1.approval_requests.overtime_works>['actions']['post']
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
  const mutationDefaults = getPostApiV1ApprovalRequestsOvertimeWorksIdActionsMutationOptions<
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

export function getApiV1ApprovalRequestsOvertimeWorksSettingQueryKey(
  options: Parameters<typeof client.api.v1.approval_requests.overtime_works.setting.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_requests/overtime_works/setting', keyArgs] as const
}

export function getApiV1ApprovalRequestsOvertimeWorksSettingQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.approval_requests.overtime_works.setting.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalRequestsOvertimeWorksSettingQueryKey>
  >({
    queryKey: getApiV1ApprovalRequestsOvertimeWorksSettingQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_requests.overtime_works.setting.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalRequestsOvertimeWorksSetting<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsOvertimeWorksSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.overtime_works.setting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalRequestsOvertimeWorksSettingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalRequestsOvertimeWorksSetting<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_requests.overtime_works.setting.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalRequestsOvertimeWorksSettingQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_requests.overtime_works.setting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalRequestsOvertimeWorksSettingQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1ApprovalFlowRoutesQueryKey(
  options: Parameters<typeof client.api.v1.approval_flow_routes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_flow_routes', keyArgs] as const
}

export function getApiV1ApprovalFlowRoutesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.api.v1.approval_flow_routes.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalFlowRoutesQueryKey>
  >({
    queryKey: getApiV1ApprovalFlowRoutesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.approval_flow_routes.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalFlowRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalFlowRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_flow_routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getApiV1ApprovalFlowRoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalFlowRoutes<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.api.v1.approval_flow_routes.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalFlowRoutesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.v1.approval_flow_routes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getApiV1ApprovalFlowRoutesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1ApprovalFlowRoutesIdQueryKey(
  params: Parameters<typeof client.api.v1.approval_flow_routes>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/approval_flow_routes/{id}', params, keyArgs] as const
}

export function getApiV1ApprovalFlowRoutesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_flow_routes>[0],
  options: Parameters<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1ApprovalFlowRoutesIdQueryKey>
  >({
    queryKey: getApiV1ApprovalFlowRoutesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .approval_flow_routes(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1ApprovalFlowRoutesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_flow_routes>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalFlowRoutesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1ApprovalFlowRoutesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1ApprovalFlowRoutesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.approval_flow_routes>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1ApprovalFlowRoutesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.approval_flow_routes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1ApprovalFlowRoutesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1YearendAdjustmentsYearEmployeesQueryKey(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  options: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/yearend_adjustments/{year}/employees', params, keyArgs] as const
}

export function getApiV1YearendAdjustmentsYearEmployeesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  options: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1YearendAdjustmentsYearEmployeesQueryKey>
  >({
    queryKey: getApiV1YearendAdjustmentsYearEmployeesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .employees.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1YearendAdjustmentsYearEmployees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1YearendAdjustmentsYearEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1YearendAdjustmentsYearEmployeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1YearendAdjustmentsYearEmployees<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1YearendAdjustmentsYearEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1YearendAdjustmentsYearEmployeesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1YearendAdjustmentsYearEmployeesEmployeeIdQueryKey(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/employees/{employee_id}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getApiV1YearendAdjustmentsYearEmployeesEmployeeIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
  options: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1YearendAdjustmentsYearEmployeesEmployeeIdQueryKey>
  >({
    queryKey: getApiV1YearendAdjustmentsYearEmployeesEmployeeIdQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .employees(params2)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1YearendAdjustmentsYearEmployeesEmployeeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1YearendAdjustmentsYearEmployeesEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getApiV1YearendAdjustmentsYearEmployeesEmployeeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1YearendAdjustmentsYearEmployeesEmployeeId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1YearendAdjustmentsYearEmployeesEmployeeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getApiV1YearendAdjustmentsYearEmployeesEmployeeIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutApiV1YearendAdjustmentsYearEmployeesEmployeeIdMutationKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/employees/{employee_id}', 'PUT'] as const
}

export function getPutApiV1YearendAdjustmentsYearEmployeesEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1YearendAdjustmentsYearEmployeesEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .employees(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1YearendAdjustmentsYearEmployeesEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['employees']>['put']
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
  const mutationDefaults = getPutApiV1YearendAdjustmentsYearEmployeesEmployeeIdMutationOptions<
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

export function getPutApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdMutationKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/payroll_and_bonus/{employee_id}',
    'PUT',
  ] as const
}

export function getPutApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .payroll_and_bonus(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['payroll_and_bonus']
            >['put']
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
    getPutApiV1YearendAdjustmentsYearPayrollAndBonusEmployeeIdMutationOptions<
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

export function getPutApiV1YearendAdjustmentsYearDependentsEmployeeIdMutationKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/dependents/{employee_id}', 'PUT'] as const
}

export function getPutApiV1YearendAdjustmentsYearDependentsEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1YearendAdjustmentsYearDependentsEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .dependents(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1YearendAdjustmentsYearDependentsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['dependents']>['put']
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
  const mutationDefaults = getPutApiV1YearendAdjustmentsYearDependentsEmployeeIdMutationOptions<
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

export function getPutApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdMutationKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/previous_jobs/{employee_id}', 'PUT'] as const
}

export function getPutApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .previous_jobs(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1YearendAdjustmentsYearPreviousJobsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['put']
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
  const mutationDefaults = getPutApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdMutationOptions<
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

export function getDeleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdMutationKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/previous_jobs/{employee_id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['delete']
      >[0]
      options: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .previous_jobs(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['previous_jobs']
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
    getDeleteApiV1YearendAdjustmentsYearPreviousJobsEmployeeIdMutationOptions<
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

export function getPostApiV1YearendAdjustmentsYearInsurancesEmployeeIdMutationKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/insurances/{employee_id}', 'POST'] as const
}

export function getPostApiV1YearendAdjustmentsYearInsurancesEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1YearendAdjustmentsYearInsurancesEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .insurances(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1YearendAdjustmentsYearInsurancesEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>['post']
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
  const mutationDefaults = getPostApiV1YearendAdjustmentsYearInsurancesEmployeeIdMutationOptions<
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

export function getPutApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdMutationKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/insurances/{employee_id}/{id}', 'PUT'] as const
}

export function getPutApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .insurances(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1YearendAdjustmentsYearInsurancesEmployeeIdId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
            >['put']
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
  const mutationDefaults = getPutApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdMutationOptions<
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

export function getDeleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdMutationKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/insurances/{employee_id}/{id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .insurances(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['insurances']>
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
    getDeleteApiV1YearendAdjustmentsYearInsurancesEmployeeIdIdMutationOptions<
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

export function getPutApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdMutationKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/housing_loan_deductions/{employee_id}',
    'PUT',
  ] as const
}

export function getPutApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .housing_loan_deductions(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<
    ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loan_deductions']
            >['put']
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
    getPutApiV1YearendAdjustmentsYearHousingLoanDeductionsEmployeeIdMutationOptions<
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

export function getPostApiV1YearendAdjustmentsYearHousingLoansEmployeeIdMutationKey() {
  return ['api', '/api/v1/yearend_adjustments/{year}/housing_loans/{employee_id}', 'POST'] as const
}

export function getPostApiV1YearendAdjustmentsYearHousingLoansEmployeeIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiV1YearendAdjustmentsYearHousingLoansEmployeeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .housing_loans(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiV1YearendAdjustmentsYearHousingLoansEmployeeId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']
              >['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']
            >['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']
            >['post']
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
  const mutationDefaults = getPostApiV1YearendAdjustmentsYearHousingLoansEmployeeIdMutationOptions<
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

export function getPutApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdMutationKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/housing_loans/{employee_id}/{id}',
    'PUT',
  ] as const
}

export function getPutApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['put']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .housing_loans(params2)(params3)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['put']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
              >['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
            >['put']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
            >['put']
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
  const mutationDefaults = getPutApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdMutationOptions<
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

export function getDeleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdMutationKey() {
  return [
    'api',
    '/api/v1/yearend_adjustments/{year}/housing_loans/{employee_id}/{id}',
    'DELETE',
  ] as const
}

export function getDeleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['delete']
      >[0]
      options: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.v1
        .yearend_adjustments(params)
        .housing_loans(params2)(params3)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.v1.yearend_adjustments>[0],
  params2: Parameters<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
            >['delete']
          >[0]
          options: Parameters<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.v1.yearend_adjustments>['housing_loans']>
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
    getDeleteApiV1YearendAdjustmentsYearHousingLoansEmployeeIdIdMutationOptions<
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
