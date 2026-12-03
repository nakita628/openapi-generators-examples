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

export function getEmployeesKey() {
  return ['Employees'] as const
}

export function getLeaveApplicationsKey() {
  return ['LeaveApplications'] as const
}

export function getPayItemsKey() {
  return ['PayItems'] as const
}

export function getPayRunsKey() {
  return ['PayRuns'] as const
}

export function getPayrollCalendarsKey() {
  return ['PayrollCalendars'] as const
}

export function getPayslipKey() {
  return ['Payslip'] as const
}

export function getSettingsKey() {
  return ['Settings'] as const
}

export function getSuperfundProductsKey() {
  return ['SuperfundProducts'] as const
}

export function getSuperfundsKey() {
  return ['Superfunds'] as const
}

export function getTimesheetsKey() {
  return ['Timesheets'] as const
}

export function getEmployeesQueryKey(options?: Parameters<typeof client.Employees.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Employees', '/Employees', keyArgs] as const
}

export function getEmployeesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Employees.get>>['error'], null>,
>(options?: Parameters<typeof client.Employees.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesQueryKey>
  >({
    queryKey: getEmployeesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Employees.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEmployees<
  TData = Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Employees.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Employees.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Employees.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEmployeesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEmployeesMutationKey() {
  return ['Employees', '/Employees', 'POST'] as const
}

export function getPostEmployeesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Employees.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Employees.post>[0]
      options?: Parameters<typeof client.Employees.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployees<
  TError = Exclude<Awaited<ReturnType<typeof client.Employees.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Employees.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Employees.post>[0]
          options?: Parameters<typeof client.Employees.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEmployeesEmployeeIDQueryKey(params: Parameters<typeof client.Employees>[0]) {
  return ['Employees', '/Employees/{EmployeeID}', params] as const
}

export function getEmployeesEmployeeIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}', 'POST'] as const
}

export function getPostEmployeesEmployeeIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDMutationOptions<TError, TOnMutateResult>(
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

export function getLeaveApplicationsQueryKey(
  options?: Parameters<typeof client.LeaveApplications.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LeaveApplications', '/LeaveApplications', keyArgs] as const
}

export function getLeaveApplicationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LeaveApplications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.get>>['error'], null>,
>(options?: Parameters<typeof client.LeaveApplications.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LeaveApplications.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLeaveApplicationsQueryKey>
  >({
    queryKey: getLeaveApplicationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LeaveApplications.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLeaveApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.LeaveApplications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.LeaveApplications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LeaveApplications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLeaveApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLeaveApplications<
  TData = Extract<
    Awaited<ReturnType<typeof client.LeaveApplications.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.LeaveApplications.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveApplicationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LeaveApplications.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLeaveApplicationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLeaveApplicationsMutationKey() {
  return ['LeaveApplications', '/LeaveApplications', 'POST'] as const
}

export function getPostLeaveApplicationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LeaveApplications.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.LeaveApplications.post>[0]
      options?: Parameters<typeof client.LeaveApplications.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLeaveApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LeaveApplications.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLeaveApplications<
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.LeaveApplications.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.LeaveApplications.post>[0]
          options?: Parameters<typeof client.LeaveApplications.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLeaveApplicationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLeaveApplicationsV2QueryKey(
  options?: Parameters<typeof client.LeaveApplications.v2.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LeaveApplications', '/LeaveApplications/v2', keyArgs] as const
}

export function getLeaveApplicationsV2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>['error'], null>,
>(options?: Parameters<typeof client.LeaveApplications.v2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLeaveApplicationsV2QueryKey>
  >({
    queryKey: getLeaveApplicationsV2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LeaveApplications.v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLeaveApplicationsV2<
  TData = Extract<
    Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveApplicationsV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LeaveApplications.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLeaveApplicationsV2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLeaveApplicationsV2<
  TData = Extract<
    Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.LeaveApplications.v2.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveApplicationsV2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LeaveApplications.v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLeaveApplicationsV2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getLeaveApplicationsLeaveApplicationIDQueryKey(
  params: Parameters<typeof client.LeaveApplications>[0],
) {
  return ['LeaveApplications', '/LeaveApplications/{LeaveApplicationID}', params] as const
}

export function getLeaveApplicationsLeaveApplicationIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: Parameters<ReturnType<typeof client.LeaveApplications>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaveApplicationsLeaveApplicationIDQueryKey>
  >({
    queryKey: getLeaveApplicationsLeaveApplicationIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .LeaveApplications(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLeaveApplicationsLeaveApplicationID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveApplicationsLeaveApplicationIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LeaveApplications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaveApplicationsLeaveApplicationIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaveApplicationsLeaveApplicationID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveApplicationsLeaveApplicationIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LeaveApplications>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaveApplicationsLeaveApplicationIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostLeaveApplicationsLeaveApplicationIDMutationKey() {
  return ['LeaveApplications', '/LeaveApplications/{LeaveApplicationID}', 'POST'] as const
}

export function getPostLeaveApplicationsLeaveApplicationIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LeaveApplications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[0]
      options?: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLeaveApplicationsLeaveApplicationIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LeaveApplications(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLeaveApplicationsLeaveApplicationID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[0]
          options?: Parameters<ReturnType<typeof client.LeaveApplications>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLeaveApplicationsLeaveApplicationIDMutationOptions<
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

export function getPostLeaveApplicationsLeaveApplicationIDApproveMutationKey() {
  return ['LeaveApplications', '/LeaveApplications/{LeaveApplicationID}/approve', 'POST'] as const
}

export function getPostLeaveApplicationsLeaveApplicationIDApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LeaveApplications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLeaveApplicationsLeaveApplicationIDApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LeaveApplications(params).approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLeaveApplicationsLeaveApplicationIDApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.LeaveApplications>['approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLeaveApplicationsLeaveApplicationIDApproveMutationOptions<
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

export function getPostLeaveApplicationsLeaveApplicationIDRejectMutationKey() {
  return ['LeaveApplications', '/LeaveApplications/{LeaveApplicationID}/reject', 'POST'] as const
}

export function getPostLeaveApplicationsLeaveApplicationIDRejectMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.LeaveApplications>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['reject']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[0]
      options?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLeaveApplicationsLeaveApplicationIDRejectMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LeaveApplications(params).reject.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLeaveApplicationsLeaveApplicationIDReject<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['reject']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.LeaveApplications>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LeaveApplications>['reject']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[0]
          options?: Parameters<ReturnType<typeof client.LeaveApplications>['reject']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLeaveApplicationsLeaveApplicationIDRejectMutationOptions<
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

export function getPayItemsQueryKey(options?: Parameters<typeof client.PayItems.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PayItems', '/PayItems', keyArgs] as const
}

export function getPayItemsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayItems.get>>['error'], null>,
>(options?: Parameters<typeof client.PayItems.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPayItemsQueryKey>
  >({
    queryKey: getPayItemsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.PayItems.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePayItems<
  TData = Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayItems.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayItems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPayItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayItems<
  TData = Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayItems.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PayItems.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayItems.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPayItemsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPayItemsMutationKey() {
  return ['PayItems', '/PayItems', 'POST'] as const
}

export function getPostPayItemsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PayItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PayItems.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PayItems.post>[0]
      options?: Parameters<typeof client.PayItems.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PayItems.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayItems<
  TError = Exclude<Awaited<ReturnType<typeof client.PayItems.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PayItems.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PayItems.post>[0]
          options?: Parameters<typeof client.PayItems.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPayItemsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPayrollCalendarsQueryKey(
  options?: Parameters<typeof client.PayrollCalendars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PayrollCalendars', '/PayrollCalendars', keyArgs] as const
}

export function getPayrollCalendarsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayrollCalendars.get>>['error'], null>,
>(options?: Parameters<typeof client.PayrollCalendars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPayrollCalendarsQueryKey>
  >({
    queryKey: getPayrollCalendarsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.PayrollCalendars.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePayrollCalendars<
  TData = Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayrollCalendars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayrollCalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayrollCalendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPayrollCalendarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayrollCalendars<
  TData = Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayrollCalendars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PayrollCalendars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayrollCalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayrollCalendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPayrollCalendarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPayrollCalendarsMutationKey() {
  return ['PayrollCalendars', '/PayrollCalendars', 'POST'] as const
}

export function getPostPayrollCalendarsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PayrollCalendars.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PayrollCalendars.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PayrollCalendars.post>[0]
      options?: Parameters<typeof client.PayrollCalendars.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayrollCalendarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PayrollCalendars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayrollCalendars<
  TError = Exclude<Awaited<ReturnType<typeof client.PayrollCalendars.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PayrollCalendars.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PayrollCalendars.post>[0]
          options?: Parameters<typeof client.PayrollCalendars.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPayrollCalendarsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPayrollCalendarsPayrollCalendarIDQueryKey(
  params: Parameters<typeof client.PayrollCalendars>[0],
) {
  return ['PayrollCalendars', '/PayrollCalendars/{PayrollCalendarID}', params] as const
}

export function getPayrollCalendarsPayrollCalendarIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PayrollCalendars>[0],
  options?: Parameters<ReturnType<typeof client.PayrollCalendars>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPayrollCalendarsPayrollCalendarIDQueryKey>
  >({
    queryKey: getPayrollCalendarsPayrollCalendarIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PayrollCalendars(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePayrollCalendarsPayrollCalendarID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PayrollCalendars>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayrollCalendarsPayrollCalendarIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PayrollCalendars>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPayrollCalendarsPayrollCalendarIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePayrollCalendarsPayrollCalendarID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PayrollCalendars>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PayrollCalendars>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayrollCalendarsPayrollCalendarIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PayrollCalendars>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPayrollCalendarsPayrollCalendarIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPayRunsQueryKey(options?: Parameters<typeof client.PayRuns.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PayRuns', '/PayRuns', keyArgs] as const
}

export function getPayRunsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayRuns.get>>['error'], null>,
>(options?: Parameters<typeof client.PayRuns.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPayRunsQueryKey>
  >({
    queryKey: getPayRunsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.PayRuns.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePayRuns<
  TData = Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPayRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayRuns<
  TData = Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayRuns.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PayRuns.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayRunsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayRuns.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPayRunsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPayRunsMutationKey() {
  return ['PayRuns', '/PayRuns', 'POST'] as const
}

export function getPostPayRunsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PayRuns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PayRuns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PayRuns.post>[0]
      options?: Parameters<typeof client.PayRuns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayRunsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PayRuns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayRuns<
  TError = Exclude<Awaited<ReturnType<typeof client.PayRuns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PayRuns.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PayRuns.post>[0]
          options?: Parameters<typeof client.PayRuns.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPayRunsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPayRunsPayRunIDQueryKey(params: Parameters<typeof client.PayRuns>[0]) {
  return ['PayRuns', '/PayRuns/{PayRunID}', params] as const
}

export function getPayRunsPayRunIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.PayRuns>[0],
  options?: Parameters<ReturnType<typeof client.PayRuns>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPayRunsPayRunIDQueryKey>
  >({
    queryKey: getPayRunsPayRunIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PayRuns(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePayRunsPayRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.PayRuns>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayRunsPayRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PayRuns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPayRunsPayRunIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayRunsPayRunID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.PayRuns>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PayRuns>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayRunsPayRunIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PayRuns>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPayRunsPayRunIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPayRunsPayRunIDMutationKey() {
  return ['PayRuns', '/PayRuns/{PayRunID}', 'POST'] as const
}

export function getPostPayRunsPayRunIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.PayRuns>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PayRuns>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.PayRuns>['post']>[0]
      options?: Parameters<ReturnType<typeof client.PayRuns>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayRunsPayRunIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PayRuns(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayRunsPayRunID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PayRuns>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.PayRuns>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PayRuns>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.PayRuns>['post']>[0]
          options?: Parameters<ReturnType<typeof client.PayRuns>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPayRunsPayRunIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPayslipPayslipIDQueryKey(params: Parameters<typeof client.Payslip>[0]) {
  return ['Payslip', '/Payslip/{PayslipID}', params] as const
}

export function getPayslipPayslipIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payslip>[0],
  options?: Parameters<ReturnType<typeof client.Payslip>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPayslipPayslipIDQueryKey>
  >({
    queryKey: getPayslipPayslipIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Payslip(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePayslipPayslipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payslip>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayslipPayslipIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Payslip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPayslipPayslipIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayslipPayslipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Payslip>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Payslip>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayslipPayslipIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Payslip>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPayslipPayslipIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPayslipPayslipIDMutationKey() {
  return ['Payslip', '/Payslip/{PayslipID}', 'POST'] as const
}

export function getPostPayslipPayslipIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Payslip>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Payslip>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Payslip>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Payslip>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayslipPayslipIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Payslip(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayslipPayslipID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Payslip>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Payslip>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Payslip>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Payslip>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Payslip>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPayslipPayslipIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSettingsQueryKey() {
  return ['Settings', '/Settings'] as const
}

export function getSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(options?: Parameters<typeof client.Settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsQueryKey>
  >({
    queryKey: getSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettings<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettings<
  TData = Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Settings.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSuperfundsQueryKey(options?: Parameters<typeof client.Superfunds.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Superfunds', '/Superfunds', keyArgs] as const
}

export function getSuperfundsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Superfunds.get>>['error'], null>,
>(options?: Parameters<typeof client.Superfunds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuperfundsQueryKey>
  >({
    queryKey: getSuperfundsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Superfunds.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuperfunds<
  TData = Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Superfunds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuperfundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Superfunds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuperfundsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuperfunds<
  TData = Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Superfunds.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Superfunds.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuperfundsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Superfunds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuperfundsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSuperfundsMutationKey() {
  return ['Superfunds', '/Superfunds', 'POST'] as const
}

export function getPostSuperfundsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Superfunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Superfunds.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Superfunds.post>[0]
      options?: Parameters<typeof client.Superfunds.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuperfundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Superfunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuperfunds<
  TError = Exclude<Awaited<ReturnType<typeof client.Superfunds.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Superfunds.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Superfunds.post>[0]
          options?: Parameters<typeof client.Superfunds.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSuperfundsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuperfundsSuperFundIDQueryKey(params: Parameters<typeof client.Superfunds>[0]) {
  return ['Superfunds', '/Superfunds/{SuperFundID}', params] as const
}

export function getSuperfundsSuperFundIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Superfunds>[0],
  options?: Parameters<ReturnType<typeof client.Superfunds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuperfundsSuperFundIDQueryKey>
  >({
    queryKey: getSuperfundsSuperFundIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Superfunds(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuperfundsSuperFundID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Superfunds>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuperfundsSuperFundIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Superfunds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSuperfundsSuperFundIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuperfundsSuperFundID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Superfunds>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Superfunds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuperfundsSuperFundIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Superfunds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuperfundsSuperFundIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSuperfundsSuperFundIDMutationKey() {
  return ['Superfunds', '/Superfunds/{SuperFundID}', 'POST'] as const
}

export function getPostSuperfundsSuperFundIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Superfunds>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Superfunds>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Superfunds>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Superfunds>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Superfunds>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuperfundsSuperFundIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Superfunds(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuperfundsSuperFundID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Superfunds>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Superfunds>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Superfunds>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Superfunds>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Superfunds>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSuperfundsSuperFundIDMutationOptions<TError, TOnMutateResult>(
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

export function getSuperfundProductsQueryKey(
  options?: Parameters<typeof client.SuperfundProducts.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['SuperfundProducts', '/SuperfundProducts', keyArgs] as const
}

export function getSuperfundProductsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.SuperfundProducts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.SuperfundProducts.get>>['error'], null>,
>(options?: Parameters<typeof client.SuperfundProducts.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.SuperfundProducts.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuperfundProductsQueryKey>
  >({
    queryKey: getSuperfundProductsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.SuperfundProducts.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuperfundProducts<
  TData = Extract<
    Awaited<ReturnType<typeof client.SuperfundProducts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.SuperfundProducts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.SuperfundProducts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuperfundProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.SuperfundProducts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuperfundProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuperfundProducts<
  TData = Extract<
    Awaited<ReturnType<typeof client.SuperfundProducts.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.SuperfundProducts.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.SuperfundProducts.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuperfundProductsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.SuperfundProducts.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuperfundProductsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getTimesheetsQueryKey(options?: Parameters<typeof client.Timesheets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Timesheets', '/Timesheets', keyArgs] as const
}

export function getTimesheetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.get>>['error'], null>,
>(options?: Parameters<typeof client.Timesheets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTimesheetsQueryKey>
  >({
    queryKey: getTimesheetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Timesheets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useTimesheets<
  TData = Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Timesheets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTimesheetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTimesheets<
  TData = Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Timesheets.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Timesheets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTimesheetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTimesheetsMutationKey() {
  return ['Timesheets', '/Timesheets', 'POST'] as const
}

export function getPostTimesheetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Timesheets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Timesheets.post>[0]
      options?: Parameters<typeof client.Timesheets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheets<
  TError = Exclude<Awaited<ReturnType<typeof client.Timesheets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Timesheets.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Timesheets.post>[0]
          options?: Parameters<typeof client.Timesheets.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getTimesheetsTimesheetIDQueryKey(params: Parameters<typeof client.Timesheets>[0]) {
  return ['Timesheets', '/Timesheets/{TimesheetID}', params] as const
}

export function getTimesheetsTimesheetIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: Parameters<ReturnType<typeof client.Timesheets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTimesheetsTimesheetIDQueryKey>
  >({
    queryKey: getTimesheetsTimesheetIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Timesheets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTimesheetsTimesheetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetsTimesheetIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Timesheets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getTimesheetsTimesheetIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseTimesheetsTimesheetID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTimesheetsTimesheetIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Timesheets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getTimesheetsTimesheetIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostTimesheetsTimesheetIDMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}', 'POST'] as const
}

export function getPostTimesheetsTimesheetIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Timesheets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Timesheets>['post']>[0]
      options?: Parameters<ReturnType<typeof client.Timesheets>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetsTimesheetIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheetsTimesheetID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Timesheets>['post']>[0]
          options?: Parameters<ReturnType<typeof client.Timesheets>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetsTimesheetIDMutationOptions<TError, TOnMutateResult>(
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
