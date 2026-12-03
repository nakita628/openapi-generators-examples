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

export function getDeductionsKey() {
  return ['Deductions'] as const
}

export function getEarningsRatesKey() {
  return ['EarningsRates'] as const
}

export function getEmployeesKey() {
  return ['Employees'] as const
}

export function getLeaveTypesKey() {
  return ['LeaveTypes'] as const
}

export function getPayRunCalendarsKey() {
  return ['PayRunCalendars'] as const
}

export function getPayRunsKey() {
  return ['PayRuns'] as const
}

export function getPaySlipsKey() {
  return ['PaySlips'] as const
}

export function getReimbursementsKey() {
  return ['Reimbursements'] as const
}

export function getSettingsKey() {
  return ['Settings'] as const
}

export function getStatutoryDeductionsKey() {
  return ['StatutoryDeductions'] as const
}

export function getSuperannuationsKey() {
  return ['Superannuations'] as const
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

export function getPutEmployeesEmployeeIDMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}', 'PUT'] as const
}

export function getPutEmployeesEmployeeIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['put']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmployeesEmployeeIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmployeesEmployeeID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Employees>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['put']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEmployeesEmployeeIDMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDEmploymentMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/Employment', 'POST'] as const
}

export function getPostEmployeesEmployeeIDEmploymentMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Employment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['Employment']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['Employment']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['Employment']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDEmploymentMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).Employment.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDEmployment<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Employment']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Employment']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['Employment']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['Employment']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDEmploymentMutationOptions<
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

export function getEmployeesEmployeeIDTaxQueryKey(params: Parameters<typeof client.Employees>[0]) {
  return ['Employees', '/Employees/{EmployeeID}/Tax', params] as const
}

export function getEmployeesEmployeeIDTaxQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['Tax']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDTaxQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDTaxQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .Tax.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDTax<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDTaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['Tax']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDTaxQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDTax<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDTaxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['Tax']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDTaxQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDTaxMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/Tax', 'POST'] as const
}

export function getPostEmployeesEmployeeIDTaxMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['Tax']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['Tax']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDTaxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).Tax.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDTax<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Tax']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['Tax']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['Tax']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDTaxMutationOptions<TError, TOnMutateResult>(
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

export function getEmployeesEmployeeIDOpeningBalancesQueryKey(
  params: Parameters<typeof client.Employees>[0],
) {
  return ['Employees', '/Employees/{EmployeeID}/OpeningBalances', params] as const
}

export function getEmployeesEmployeeIDOpeningBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['OpeningBalances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDOpeningBalancesQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDOpeningBalancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .OpeningBalances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDOpeningBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDOpeningBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['OpeningBalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDOpeningBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDOpeningBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDOpeningBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['OpeningBalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDOpeningBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDOpeningBalancesMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/OpeningBalances', 'POST'] as const
}

export function getPostEmployeesEmployeeIDOpeningBalancesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['OpeningBalances']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['OpeningBalances']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDOpeningBalancesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).OpeningBalances.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDOpeningBalances<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['OpeningBalances']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['OpeningBalances']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['OpeningBalances']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDOpeningBalancesMutationOptions<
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

export function getEmployeesEmployeeIDLeaveQueryKey(
  params: Parameters<typeof client.Employees>[0],
) {
  return ['Employees', '/Employees/{EmployeeID}/Leave', params] as const
}

export function getEmployeesEmployeeIDLeaveQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['Leave']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDLeaveQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDLeaveQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .Leave.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDLeave<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeaveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['Leave']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDLeaveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDLeave<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeaveQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['Leave']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDLeaveQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDLeaveMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/Leave', 'POST'] as const
}

export function getPostEmployeesEmployeeIDLeaveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['Leave']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['Leave']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDLeaveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).Leave.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDLeave<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Leave']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['Leave']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['Leave']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDLeaveMutationOptions<TError, TOnMutateResult>(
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

export function getPutEmployeesEmployeeIDLeaveLeaveIDMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/Leave/{LeaveID}', 'PUT'] as const
}

export function getPutEmployeesEmployeeIDLeaveLeaveIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Leave']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmployeesEmployeeIDLeaveLeaveIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).Leave(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmployeesEmployeeIDLeaveLeaveID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Leave']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutEmployeesEmployeeIDLeaveLeaveIDMutationOptions<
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

export function getDeleteEmployeesEmployeeIDLeaveLeaveIDMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/Leave/{LeaveID}', 'DELETE'] as const
}

export function getDeleteEmployeesEmployeeIDLeaveLeaveIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Leave']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmployeesEmployeeIDLeaveLeaveIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).Leave(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmployeesEmployeeIDLeaveLeaveID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Leave']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Leave']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.Employees>['Leave']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['Leave']>['delete']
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
  const mutationDefaults = getDeleteEmployeesEmployeeIDLeaveLeaveIDMutationOptions<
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

export function getEmployeesEmployeeIDLeaveBalancesQueryKey(
  params: Parameters<typeof client.Employees>[0],
) {
  return ['Employees', '/Employees/{EmployeeID}/LeaveBalances', params] as const
}

export function getEmployeesEmployeeIDLeaveBalancesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['LeaveBalances']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDLeaveBalancesQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDLeaveBalancesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .LeaveBalances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDLeaveBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeaveBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['LeaveBalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDLeaveBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDLeaveBalances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveBalances']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeaveBalancesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['LeaveBalances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDLeaveBalancesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEmployeesEmployeeIDLeavePeriodsQueryKey(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['LeavePeriods']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Employees', '/Employees/{EmployeeID}/LeavePeriods', params, keyArgs] as const
}

export function getEmployeesEmployeeIDLeavePeriodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['LeavePeriods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDLeavePeriodsQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDLeavePeriodsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .LeavePeriods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDLeavePeriods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeavePeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['LeavePeriods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDLeavePeriodsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDLeavePeriods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['LeavePeriods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeavePeriodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['LeavePeriods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDLeavePeriodsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDLeaveSetupMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/LeaveSetup', 'POST'] as const
}

export function getPostEmployeesEmployeeIDLeaveSetupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveSetup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveSetup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['LeaveSetup']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['LeaveSetup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDLeaveSetupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).LeaveSetup.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDLeaveSetup<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveSetup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveSetup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['LeaveSetup']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['LeaveSetup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDLeaveSetupMutationOptions<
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

export function getEmployeesEmployeeIDLeaveTypesQueryKey(
  params: Parameters<typeof client.Employees>[0],
) {
  return ['Employees', '/Employees/{EmployeeID}/LeaveTypes', params] as const
}

export function getEmployeesEmployeeIDLeaveTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['LeaveTypes']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDLeaveTypesQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDLeaveTypesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .LeaveTypes.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDLeaveTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeaveTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['LeaveTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDLeaveTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDLeaveTypes<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDLeaveTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['LeaveTypes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDLeaveTypesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDLeaveTypesMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/LeaveTypes', 'POST'] as const
}

export function getPostEmployeesEmployeeIDLeaveTypesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['LeaveTypes']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['LeaveTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDLeaveTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).LeaveTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDLeaveTypes<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['LeaveTypes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['LeaveTypes']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['LeaveTypes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDLeaveTypesMutationOptions<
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

export function getEmployeesEmployeeIDPaymentMethodsQueryKey(
  params: Parameters<typeof client.Employees>[0],
) {
  return ['Employees', '/Employees/{EmployeeID}/PaymentMethods', params] as const
}

export function getEmployeesEmployeeIDPaymentMethodsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['PaymentMethods']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDPaymentMethodsQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDPaymentMethodsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .PaymentMethods.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['PaymentMethods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDPaymentMethodsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDPaymentMethodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['PaymentMethods']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDPaymentMethodsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDPaymentMethodsMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/PaymentMethods', 'POST'] as const
}

export function getPostEmployeesEmployeeIDPaymentMethodsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['PaymentMethods']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['PaymentMethods']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDPaymentMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).PaymentMethods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDPaymentMethods<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['PaymentMethods']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['PaymentMethods']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['PaymentMethods']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDPaymentMethodsMutationOptions<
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

export function getEmployeesEmployeeIDPayTemplatesQueryKey(
  params: Parameters<typeof client.Employees>[0],
) {
  return ['Employees', '/Employees/{EmployeeID}/PayTemplates', params] as const
}

export function getEmployeesEmployeeIDPayTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDPayTemplatesQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDPayTemplatesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .PayTemplates.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDPayTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDPayTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDPayTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDPayTemplates<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDPayTemplatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDPayTemplatesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDPayTemplatesEarningsMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/PayTemplates/Earnings', 'POST'] as const
}

export function getPostEmployeesEmployeeIDPayTemplatesEarningsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.Employees>['PayTemplates']['Earnings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDPayTemplatesEarningsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Employees(params)
        .PayTemplates.Earnings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDPayTemplatesEarnings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<typeof client.Employees>['PayTemplates']['Earnings']['post']
          >[0]
          options?: Parameters<
            ReturnType<typeof client.Employees>['PayTemplates']['Earnings']['post']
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
  const mutationDefaults = getPostEmployeesEmployeeIDPayTemplatesEarningsMutationOptions<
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

export function getPutEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationKey() {
  return [
    'Employees',
    '/Employees/{EmployeeID}/PayTemplates/Earnings/{PayTemplateEarningID}',
    'PUT',
  ] as const
}

export function getPutEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['put']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['put']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Employees(params)
        .PayTemplates.Earnings(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['put']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['put']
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
    getPutEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationOptions<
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

export function getDeleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationKey() {
  return [
    'Employees',
    '/Employees/{EmployeeID}/PayTemplates/Earnings/{PayTemplateEarningID}',
    'DELETE',
  ] as const
}

export function getDeleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Employees(params)
        .PayTemplates.Earnings(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningID<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['PayTemplates']['Earnings']>['delete']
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
    getDeleteEmployeesEmployeeIDPayTemplatesEarningsPayTemplateEarningIDMutationOptions<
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

export function getPostEmployeesEmployeeIDPayTemplateEarningsMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/PayTemplateEarnings', 'POST'] as const
}

export function getPostEmployeesEmployeeIDPayTemplateEarningsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['PayTemplateEarnings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplateEarnings']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['PayTemplateEarnings']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['PayTemplateEarnings']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDPayTemplateEarningsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).PayTemplateEarnings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDPayTemplateEarnings<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.Employees>['PayTemplateEarnings']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['PayTemplateEarnings']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['PayTemplateEarnings']['post']>[0]
          options?: Parameters<
            ReturnType<typeof client.Employees>['PayTemplateEarnings']['post']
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
  const mutationDefaults = getPostEmployeesEmployeeIDPayTemplateEarningsMutationOptions<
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

export function getDeductionsQueryKey(options?: Parameters<typeof client.Deductions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Deductions', '/Deductions', keyArgs] as const
}

export function getDeductionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Deductions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Deductions.get>>['error'], null>,
>(options?: Parameters<typeof client.Deductions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Deductions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeductionsQueryKey>
  >({
    queryKey: getDeductionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Deductions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeductions<
  TData = Extract<Awaited<ReturnType<typeof client.Deductions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Deductions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Deductions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeductionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Deductions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeductionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeductions<
  TData = Extract<Awaited<ReturnType<typeof client.Deductions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Deductions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Deductions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeductionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Deductions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeductionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDeductionsMutationKey() {
  return ['Deductions', '/Deductions', 'POST'] as const
}

export function getPostDeductionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Deductions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Deductions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Deductions.post>[0]
      options?: Parameters<typeof client.Deductions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeductionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Deductions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeductions<
  TError = Exclude<Awaited<ReturnType<typeof client.Deductions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Deductions.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Deductions.post>[0]
          options?: Parameters<typeof client.Deductions.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeductionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeductionsDeductionIdQueryKey(params: Parameters<typeof client.Deductions>[0]) {
  return ['Deductions', '/Deductions/{deductionId}', params] as const
}

export function getDeductionsDeductionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Deductions>[0],
  options?: Parameters<ReturnType<typeof client.Deductions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeductionsDeductionIdQueryKey>
  >({
    queryKey: getDeductionsDeductionIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Deductions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeductionsDeductionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Deductions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeductionsDeductionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Deductions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeductionsDeductionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeductionsDeductionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.Deductions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Deductions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeductionsDeductionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Deductions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeductionsDeductionIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getStatutoryDeductionsQueryKey(
  options?: Parameters<typeof client.StatutoryDeductions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['StatutoryDeductions', '/StatutoryDeductions', keyArgs] as const
}

export function getStatutoryDeductionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.StatutoryDeductions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StatutoryDeductions.get>>['error'], null>,
>(options?: Parameters<typeof client.StatutoryDeductions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.StatutoryDeductions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatutoryDeductionsQueryKey>
  >({
    queryKey: getStatutoryDeductionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.StatutoryDeductions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatutoryDeductions<
  TData = Extract<
    Awaited<ReturnType<typeof client.StatutoryDeductions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StatutoryDeductions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.StatutoryDeductions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatutoryDeductionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.StatutoryDeductions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatutoryDeductionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatutoryDeductions<
  TData = Extract<
    Awaited<ReturnType<typeof client.StatutoryDeductions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.StatutoryDeductions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.StatutoryDeductions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatutoryDeductionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.StatutoryDeductions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatutoryDeductionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatutoryDeductionsIdQueryKey(
  params: Parameters<typeof client.StatutoryDeductions>[0],
) {
  return ['StatutoryDeductions', '/StatutoryDeductions/{id}', params] as const
}

export function getStatutoryDeductionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StatutoryDeductions>[0],
  options?: Parameters<ReturnType<typeof client.StatutoryDeductions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getStatutoryDeductionsIdQueryKey>
  >({
    queryKey: getStatutoryDeductionsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .StatutoryDeductions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useStatutoryDeductionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StatutoryDeductions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatutoryDeductionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StatutoryDeductions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getStatutoryDeductionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseStatutoryDeductionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.StatutoryDeductions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.StatutoryDeductions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getStatutoryDeductionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.StatutoryDeductions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getStatutoryDeductionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getSuperannuationsQueryKey(
  options?: Parameters<typeof client.Superannuations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Superannuations', '/Superannuations', keyArgs] as const
}

export function getSuperannuationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Superannuations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Superannuations.get>>['error'], null>,
>(options?: Parameters<typeof client.Superannuations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Superannuations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSuperannuationsQueryKey>
  >({
    queryKey: getSuperannuationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Superannuations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSuperannuations<
  TData = Extract<Awaited<ReturnType<typeof client.Superannuations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Superannuations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Superannuations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuperannuationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Superannuations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSuperannuationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSuperannuations<
  TData = Extract<Awaited<ReturnType<typeof client.Superannuations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Superannuations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Superannuations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getSuperannuationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Superannuations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSuperannuationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostSuperannuationsMutationKey() {
  return ['Superannuations', '/Superannuations', 'POST'] as const
}

export function getPostSuperannuationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Superannuations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Superannuations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Superannuations.post>[0]
      options?: Parameters<typeof client.Superannuations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSuperannuationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Superannuations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSuperannuations<
  TError = Exclude<Awaited<ReturnType<typeof client.Superannuations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Superannuations.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Superannuations.post>[0]
          options?: Parameters<typeof client.Superannuations.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSuperannuationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSuperannuationsSuperannuationIDQueryKey(
  params: Parameters<typeof client.Superannuations>[0],
) {
  return ['Superannuations', '/Superannuations/{SuperannuationID}', params] as const
}

export function getSuperannuationsSuperannuationIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Superannuations>[0],
  options?: Parameters<ReturnType<typeof client.Superannuations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSuperannuationsSuperannuationIDQueryKey>
  >({
    queryKey: getSuperannuationsSuperannuationIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Superannuations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSuperannuationsSuperannuationID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Superannuations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuperannuationsSuperannuationIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Superannuations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSuperannuationsSuperannuationIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSuperannuationsSuperannuationID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Superannuations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Superannuations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSuperannuationsSuperannuationIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Superannuations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSuperannuationsSuperannuationIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEarningsRatesQueryKey(options?: Parameters<typeof client.EarningsRates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['EarningsRates', '/EarningsRates', keyArgs] as const
}

export function getEarningsRatesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.EarningsRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarningsRates.get>>['error'], null>,
>(options?: Parameters<typeof client.EarningsRates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.EarningsRates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEarningsRatesQueryKey>
  >({
    queryKey: getEarningsRatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.EarningsRates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEarningsRates<
  TData = Extract<Awaited<ReturnType<typeof client.EarningsRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarningsRates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.EarningsRates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.EarningsRates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEarningsRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEarningsRates<
  TData = Extract<Awaited<ReturnType<typeof client.EarningsRates.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.EarningsRates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.EarningsRates.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsRatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.EarningsRates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEarningsRatesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEarningsRatesMutationKey() {
  return ['EarningsRates', '/EarningsRates', 'POST'] as const
}

export function getPostEarningsRatesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.EarningsRates.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.EarningsRates.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.EarningsRates.post>[0]
      options?: Parameters<typeof client.EarningsRates.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEarningsRatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.EarningsRates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEarningsRates<
  TError = Exclude<Awaited<ReturnType<typeof client.EarningsRates.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.EarningsRates.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.EarningsRates.post>[0]
          options?: Parameters<typeof client.EarningsRates.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEarningsRatesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEarningsRatesEarningsRateIDQueryKey(
  params: Parameters<typeof client.EarningsRates>[0],
) {
  return ['EarningsRates', '/EarningsRates/{EarningsRateID}', params] as const
}

export function getEarningsRatesEarningsRateIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.EarningsRates>[0],
  options?: Parameters<ReturnType<typeof client.EarningsRates>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEarningsRatesEarningsRateIDQueryKey>
  >({
    queryKey: getEarningsRatesEarningsRateIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .EarningsRates(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEarningsRatesEarningsRateID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.EarningsRates>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsRatesEarningsRateIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.EarningsRates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEarningsRatesEarningsRateIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEarningsRatesEarningsRateID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.EarningsRates>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.EarningsRates>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEarningsRatesEarningsRateIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.EarningsRates>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEarningsRatesEarningsRateIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getLeaveTypesQueryKey(options?: Parameters<typeof client.LeaveTypes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['LeaveTypes', '/LeaveTypes', keyArgs] as const
}

export function getLeaveTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.LeaveTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveTypes.get>>['error'], null>,
>(options?: Parameters<typeof client.LeaveTypes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.LeaveTypes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getLeaveTypesQueryKey>
  >({
    queryKey: getLeaveTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.LeaveTypes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useLeaveTypes<
  TData = Extract<Awaited<ReturnType<typeof client.LeaveTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.LeaveTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LeaveTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getLeaveTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseLeaveTypes<
  TData = Extract<Awaited<ReturnType<typeof client.LeaveTypes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveTypes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.LeaveTypes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.LeaveTypes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getLeaveTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLeaveTypesMutationKey() {
  return ['LeaveTypes', '/LeaveTypes', 'POST'] as const
}

export function getPostLeaveTypesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.LeaveTypes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.LeaveTypes.post>[0]
      options?: Parameters<typeof client.LeaveTypes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLeaveTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.LeaveTypes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLeaveTypes<
  TError = Exclude<Awaited<ReturnType<typeof client.LeaveTypes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.LeaveTypes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.LeaveTypes.post>[0]
          options?: Parameters<typeof client.LeaveTypes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLeaveTypesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getLeaveTypesLeaveTypeIDQueryKey(params: Parameters<typeof client.LeaveTypes>[0]) {
  return ['LeaveTypes', '/LeaveTypes/{LeaveTypeID}', params] as const
}

export function getLeaveTypesLeaveTypeIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.LeaveTypes>[0],
  options?: Parameters<ReturnType<typeof client.LeaveTypes>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLeaveTypesLeaveTypeIDQueryKey>
  >({
    queryKey: getLeaveTypesLeaveTypeIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .LeaveTypes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useLeaveTypesLeaveTypeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.LeaveTypes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveTypesLeaveTypeIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LeaveTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getLeaveTypesLeaveTypeIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseLeaveTypesLeaveTypeID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.LeaveTypes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.LeaveTypes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getLeaveTypesLeaveTypeIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.LeaveTypes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getLeaveTypesLeaveTypeIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReimbursementsQueryKey(
  options?: Parameters<typeof client.Reimbursements.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Reimbursements', '/Reimbursements', keyArgs] as const
}

export function getReimbursementsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.Reimbursements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reimbursements.get>>['error'], null>,
>(options?: Parameters<typeof client.Reimbursements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.Reimbursements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReimbursementsQueryKey>
  >({
    queryKey: getReimbursementsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Reimbursements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReimbursements<
  TData = Extract<Awaited<ReturnType<typeof client.Reimbursements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reimbursements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Reimbursements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReimbursementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reimbursements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReimbursementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReimbursements<
  TData = Extract<Awaited<ReturnType<typeof client.Reimbursements.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.Reimbursements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.Reimbursements.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReimbursementsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Reimbursements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReimbursementsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostReimbursementsMutationKey() {
  return ['Reimbursements', '/Reimbursements', 'POST'] as const
}

export function getPostReimbursementsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.Reimbursements.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.Reimbursements.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.Reimbursements.post>[0]
      options?: Parameters<typeof client.Reimbursements.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostReimbursementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Reimbursements.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostReimbursements<
  TError = Exclude<Awaited<ReturnType<typeof client.Reimbursements.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.Reimbursements.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.Reimbursements.post>[0]
          options?: Parameters<typeof client.Reimbursements.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostReimbursementsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getReimbursementsReimbursementIDQueryKey(
  params: Parameters<typeof client.Reimbursements>[0],
) {
  return ['Reimbursements', '/Reimbursements/{ReimbursementID}', params] as const
}

export function getReimbursementsReimbursementIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Reimbursements>[0],
  options?: Parameters<ReturnType<typeof client.Reimbursements>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReimbursementsReimbursementIDQueryKey>
  >({
    queryKey: getReimbursementsReimbursementIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Reimbursements(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReimbursementsReimbursementID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Reimbursements>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReimbursementsReimbursementIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Reimbursements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReimbursementsReimbursementIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReimbursementsReimbursementID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Reimbursements>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Reimbursements>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReimbursementsReimbursementIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Reimbursements>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReimbursementsReimbursementIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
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

export function getDeleteTimesheetsTimesheetIDMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}', 'DELETE'] as const
}

export function getDeleteTimesheetsTimesheetIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Timesheets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTimesheetsTimesheetIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTimesheetsTimesheetID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.Timesheets>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteTimesheetsTimesheetIDMutationOptions<TError, TOnMutateResult>(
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

export function getPostTimesheetsTimesheetIDLinesMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Lines', 'POST'] as const
}

export function getPostTimesheetsTimesheetIDLinesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Timesheets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetsTimesheetIDLinesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).Lines.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheetsTimesheetIDLines<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Lines']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Timesheets>['Lines']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetsTimesheetIDLinesMutationOptions<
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

export function getPostTimesheetsTimesheetIDApproveMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Approve', 'POST'] as const
}

export function getPostTimesheetsTimesheetIDApproveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Timesheets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetsTimesheetIDApproveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).Approve.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheetsTimesheetIDApprove<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['Approve']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Timesheets>['Approve']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetsTimesheetIDApproveMutationOptions<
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

export function getPostTimesheetsTimesheetIDRevertToDraftMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/RevertToDraft', 'POST'] as const
}

export function getPostTimesheetsTimesheetIDRevertToDraftMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Timesheets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTimesheetsTimesheetIDRevertToDraftMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).RevertToDraft.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTimesheetsTimesheetIDRevertToDraft<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Timesheets>['RevertToDraft']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTimesheetsTimesheetIDRevertToDraftMutationOptions<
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

export function getPutTimesheetsTimesheetIDLinesTimesheetLineIDMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}', 'PUT'] as const
}

export function getPutTimesheetsTimesheetIDLinesTimesheetLineIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutTimesheetsTimesheetIDLinesTimesheetLineIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).Lines(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutTimesheetsTimesheetIDLinesTimesheetLineID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutTimesheetsTimesheetIDLinesTimesheetLineIDMutationOptions<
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

export function getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDMutationKey() {
  return ['Timesheets', '/Timesheets/{TimesheetID}/Lines/{TimesheetLineID}', 'DELETE'] as const
}

export function getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Timesheets(params).Lines(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteTimesheetsTimesheetIDLinesTimesheetLineID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Timesheets>[0],
  params2: Parameters<ReturnType<typeof client.Timesheets>['Lines']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Timesheets>['Lines']>['delete']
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
  const mutationDefaults = getDeleteTimesheetsTimesheetIDLinesTimesheetLineIDMutationOptions<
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

export function getPayRunCalendarsQueryKey(
  options?: Parameters<typeof client.PayRunCalendars.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PayRunCalendars', '/PayRunCalendars', keyArgs] as const
}

export function getPayRunCalendarsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.PayRunCalendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayRunCalendars.get>>['error'], null>,
>(options?: Parameters<typeof client.PayRunCalendars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.PayRunCalendars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPayRunCalendarsQueryKey>
  >({
    queryKey: getPayRunCalendarsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.PayRunCalendars.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePayRunCalendars<
  TData = Extract<Awaited<ReturnType<typeof client.PayRunCalendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayRunCalendars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PayRunCalendars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayRunCalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayRunCalendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPayRunCalendarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePayRunCalendars<
  TData = Extract<Awaited<ReturnType<typeof client.PayRunCalendars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PayRunCalendars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PayRunCalendars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPayRunCalendarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.PayRunCalendars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPayRunCalendarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPayRunCalendarsMutationKey() {
  return ['PayRunCalendars', '/PayRunCalendars', 'POST'] as const
}

export function getPostPayRunCalendarsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.PayRunCalendars.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.PayRunCalendars.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.PayRunCalendars.post>[0]
      options?: Parameters<typeof client.PayRunCalendars.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPayRunCalendarsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PayRunCalendars.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayRunCalendars<
  TError = Exclude<Awaited<ReturnType<typeof client.PayRunCalendars.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.PayRunCalendars.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.PayRunCalendars.post>[0]
          options?: Parameters<typeof client.PayRunCalendars.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPayRunCalendarsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPayRunCalendarsPayrollCalendarIDQueryKey(
  params: Parameters<typeof client.PayRunCalendars>[0],
) {
  return ['PayRunCalendars', '/PayRunCalendars/{PayrollCalendarID}', params] as const
}

export function getPayRunCalendarsPayrollCalendarIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PayRunCalendars>[0],
  options?: Parameters<ReturnType<typeof client.PayRunCalendars>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPayRunCalendarsPayrollCalendarIDQueryKey>
  >({
    queryKey: getPayRunCalendarsPayrollCalendarIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PayRunCalendars(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePayRunCalendarsPayrollCalendarID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PayRunCalendars>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayRunCalendarsPayrollCalendarIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PayRunCalendars>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPayRunCalendarsPayrollCalendarIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePayRunCalendarsPayrollCalendarID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.PayRunCalendars>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PayRunCalendars>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPayRunCalendarsPayrollCalendarIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PayRunCalendars>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPayRunCalendarsPayrollCalendarIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEmployeesEmployeeIDSalaryAndWagesQueryKey(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['Employees', '/Employees/{EmployeeID}/SalaryAndWages', params, keyArgs] as const
}

export function getEmployeesEmployeeIDSalaryAndWagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDSalaryAndWagesQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDSalaryAndWagesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .SalaryAndWages.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDSalaryAndWages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDSalaryAndWagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDSalaryAndWagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDSalaryAndWages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDSalaryAndWagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDSalaryAndWagesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDSalaryAndWagesMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/SalaryAndWages', 'POST'] as const
}

export function getPostEmployeesEmployeeIDSalaryAndWagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDSalaryAndWagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params).SalaryAndWages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDSalaryAndWages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDSalaryAndWagesMutationOptions<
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

export function getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryKey(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0],
) {
  return [
    'Employees',
    '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
    params,
    params2,
  ] as const
}

export function getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        .SalaryAndWages(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}', 'PUT'] as const
}

export function getPutEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['put']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['put']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Employees(params)
        .SalaryAndWages(params2)
        .put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['put']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['put']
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
  const mutationDefaults = getPutEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDMutationOptions<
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

export function getDeleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDMutationKey() {
  return [
    'Employees',
    '/Employees/{EmployeeID}/SalaryAndWages/{SalaryAndWagesID}',
    'DELETE',
  ] as const
}

export function getDeleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Employees(params)
        .SalaryAndWages(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['SalaryAndWages']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['delete']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['SalaryAndWages']>['delete']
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
    getDeleteEmployeesEmployeeIDSalaryAndWagesSalaryAndWagesIDMutationOptions<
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

export function getPaySlipsQueryKey(options: Parameters<typeof client.PaySlips.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['PaySlips', '/PaySlips', keyArgs] as const
}

export function getPaySlipsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.PaySlips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PaySlips.get>>['error'], null>,
>(options: Parameters<typeof client.PaySlips.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.PaySlips.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPaySlipsQueryKey>
  >({
    queryKey: getPaySlipsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.PaySlips.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePaySlips<
  TData = Extract<Awaited<ReturnType<typeof client.PaySlips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PaySlips.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PaySlips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaySlipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.PaySlips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPaySlipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaySlips<
  TData = Extract<Awaited<ReturnType<typeof client.PaySlips.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.PaySlips.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.PaySlips.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPaySlipsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.PaySlips.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPaySlipsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPaySlipsPaySlipIDQueryKey(params: Parameters<typeof client.PaySlips>[0]) {
  return ['PaySlips', '/PaySlips/{PaySlipID}', params] as const
}

export function getPaySlipsPaySlipIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.PaySlips>[0],
  options?: Parameters<ReturnType<typeof client.PaySlips>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPaySlipsPaySlipIDQueryKey>
  >({
    queryKey: getPaySlipsPaySlipIDQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .PaySlips(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePaySlipsPaySlipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.PaySlips>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaySlipsPaySlipIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PaySlips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPaySlipsPaySlipIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePaySlipsPaySlipID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.PaySlips>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PaySlips>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPaySlipsPaySlipIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.PaySlips>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPaySlipsPaySlipIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutPaySlipsPaySlipIDMutationKey() {
  return ['PaySlips', '/PaySlips/{PaySlipID}', 'PUT'] as const
}

export function getPutPaySlipsPaySlipIDMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PaySlips>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.PaySlips>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.PaySlips>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.PaySlips>['put']>[0]
      options?: Parameters<ReturnType<typeof client.PaySlips>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPaySlipsPaySlipIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.PaySlips(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPaySlipsPaySlipID<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.PaySlips>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.PaySlips>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.PaySlips>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.PaySlips>['put']>[0]
          options?: Parameters<ReturnType<typeof client.PaySlips>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPaySlipsPaySlipIDMutationOptions<TError, TOnMutateResult>(params)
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

export function getSettingsTrackingCategoriesQueryKey() {
  return ['Settings', '/Settings/TrackingCategories'] as const
}

export function getSettingsTrackingCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.Settings.TrackingCategories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSettingsTrackingCategoriesQueryKey>
  >({
    queryKey: getSettingsTrackingCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.Settings.TrackingCategories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useSettingsTrackingCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTrackingCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.TrackingCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSettingsTrackingCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSettingsTrackingCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.Settings.TrackingCategories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSettingsTrackingCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.Settings.TrackingCategories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSettingsTrackingCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEmployeesEmployeeIDWorkingPatternsQueryKey(
  params: Parameters<typeof client.Employees>[0],
) {
  return ['Employees', '/Employees/{EmployeeID}/Working-Patterns', params] as const
}

export function getEmployeesEmployeeIDWorkingPatternsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDWorkingPatternsQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDWorkingPatternsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        ['Working-Patterns'].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDWorkingPatterns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDWorkingPatternsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDWorkingPatternsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDWorkingPatterns<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDWorkingPatternsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDWorkingPatternsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostEmployeesEmployeeIDWorkingPatternsMutationKey() {
  return ['Employees', '/Employees/{EmployeeID}/Working-Patterns', 'POST'] as const
}

export function getPostEmployeesEmployeeIDWorkingPatternsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.Employees>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']['post']>[0]
      options?: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmployeesEmployeeIDWorkingPatternsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.Employees(params)['Working-Patterns'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmployeesEmployeeIDWorkingPatterns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']['post']>[0]
          options?: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmployeesEmployeeIDWorkingPatternsMutationOptions<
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

export function getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryKey(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0],
) {
  return [
    'Employees',
    '/Employees/{EmployeeID}/Working-Patterns/{EmployeeWorkingPatternID}',
    params,
    params2,
  ] as const
}

export function getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryKey>
  >({
    queryKey: getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryKey(
      params,
      params2,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .Employees(params)
        ['Working-Patterns'](params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDMutationKey() {
  return [
    'Employees',
    '/Employees/{EmployeeID}/Working-Patterns/{EmployeeWorkingPatternID}',
    'DELETE',
  ] as const
}

export function getDeleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .Employees(params)
        ['Working-Patterns'](params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.Employees>[0],
  params2: Parameters<ReturnType<typeof client.Employees>['Working-Patterns']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.Employees>['Working-Patterns']>['delete']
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
    getDeleteEmployeesEmployeeIDWorkingPatternsEmployeeWorkingPatternIDMutationOptions<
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
